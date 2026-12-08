import * as THREE from 'three';
import type { Product } from '../data/products';
import { buildHelicalThread } from './threadGeometry';
import { steelMaterial } from './materials';

/**
 * Product-specific procedural geometry, rebuilt family-by-family from the
 * supplied catalogue photographs (public/products/catalog/overview/Images):
 *
 * - Socket head cap screws: straight cylindrical head with rim chamfers, real
 *   recessed hex socket, thread running up to the head (no plain section),
 *   black-oxide tone as photographed.
 * - Ultraflat head: wide shallow conical-underside disc, hex socket, full
 *   thread, black-oxide tone as photographed.
 * - Countersunk (CSK): 100° conical flat head with hex socket, full thread.
 * - Phillips truss: wide low mushroom dome with a Phillips cross recess.
 * - Phillips/slot pan: domed pan head with a single slot groove.
 * - Hex / LH / nyloc nuts: hex body with washer faces, visible internal
 *   thread rings; nyloc gets a crimped collar with a white nylon ring.
 * - Plain washers: DIN 125 proportions per diameter.
 * - Threaded rivets: flanged hollow insert with splined body and internal
 *   thread (no mandrel stub).
 * - Fixed/floating anchor nuts: pierced sheet plate (real holes), central
 *   threaded boss, formed straps/humps as photographed.
 * - Spherical bearing: grooved outer ring + protruding inner race, dark tone.
 * - Rod ends EBLM/EBRM: female eye housing with brass liner, steel race,
 *   tapered body and hex collar with internal thread; EBRM adds grease nipple.
 * - Quarter-turn stud/receptacle/retainer: slotted domed head + white collar
 *   + cross pin (stud), stepped body with cam window (receptacle), pierced
 *   plate with two spring clips (retainer).
 *
 * The locked scroll-driven journey (geometry.ts) is untouched.
 */
const MM = 0.11; // world units per catalogue millimetre

const num = (value: string | undefined, fallback: number) => {
  const n = Number.parseFloat(value ?? '');
  return Number.isFinite(n) && n > 0 ? n : fallback;
};
const specNumber = (p: Product, label: string, fallback: number) =>
  num(p.specs.find((s) => s.label.toLowerCase() === label.toLowerCase())?.value, fallback);
const diameterMm = (p: Product) => num(p.diameter.replace(/[^\d.]/g, ''), 4);
const mm = (v: number) => v * MM;

type Dimensions = {
  diameter: number;
  length: number;
  pitch: number;
  headDiameter: number;
  headHeight: number;
  acrossFlats: number;
  nutThickness: number;
  shankR: number;
  shankLen: number;
  headR: number;
  headH: number;
};

export function productDimensions(p: Product): Dimensions {
  const diameter = diameterMm(p);
  const length = specNumber(p, 'Length', 16);
  const pitch = specNumber(p, 'Thread pitch', 0.7);
  const headDiameter = specNumber(p, 'Head diameter', diameter * 1.6);
  const headHeight = specNumber(p, 'Head height', p.fastenerType === 'Ultraflat Head Socket Screw' ? 1.2 : diameter);
  const acrossFlats = specNumber(p, 'Across flats', diameter * 1.6);
  const nutThickness = specNumber(p, 'Nut thickness', diameter * 0.8);
  return {
    diameter, length, pitch, headDiameter, headHeight, acrossFlats, nutThickness,
    shankR: diameter * MM / 2,
    shankLen: p.fastenerType.includes('Nut') || p.fastenerType.includes('Washer') ? diameter * 0.6 : length * MM,
    headR: headDiameter * MM / 2,
    headH: headHeight * MM,
  };
}

/* ------------------------------------------------------------------ kits */

type Kit = {
  dark: THREE.MeshStandardMaterial;
  socket: THREE.MeshStandardMaterial;
  nylon: THREE.MeshStandardMaterial;
  brass: THREE.Material;
  threadSteel: THREE.MeshStandardMaterial;
  shellSteel: THREE.MeshStandardMaterial;
  charcoal: THREE.MeshStandardMaterial;
  raceSteel: THREE.MeshStandardMaterial;
  whitePlastic: THREE.MeshStandardMaterial;
  boreDark: THREE.MeshStandardMaterial;
  all: THREE.Material[];
};

function makeKit(blackSocket: boolean): Kit {
  const mk = (opts: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(opts);
  const dark = mk({ color: '#101216', metalness: 0.25, roughness: 0.88, side: THREE.DoubleSide });
  dark.envMapIntensity = 0.25; // matte cavity shadow, not a mirror
  const socket = mk({
    color: blackSocket ? '#43484e' : '#22262b', metalness: 0.85, roughness: 0.55, side: THREE.DoubleSide,
  });
  socket.envMapIntensity = 0.3; // interiors must stay dark against the env reflections
  const nylon = mk({ color: '#ece7da', metalness: 0.05, roughness: 0.55 });
  const brass = steelMaterial('brass');
  const threadSteel = mk({ color: '#454b52', metalness: 0.9, roughness: 0.45, side: THREE.DoubleSide });
  threadSteel.envMapIntensity = 0.55;
  const shellSteel = mk({ color: '#9aa1a7', metalness: 0.9, roughness: 0.5, side: THREE.DoubleSide });
  const charcoal = mk({ color: '#33363a', metalness: 0.85, roughness: 0.52 });
  const raceSteel = mk({ color: '#767d84', metalness: 1.0, roughness: 0.34 });
  const whitePlastic = mk({
    color: '#e9e7e0', metalness: 0.0, roughness: 0.35, transparent: true, opacity: 0.62, side: THREE.DoubleSide,
  });
  const boreDark = mk({ color: '#0c0e11', metalness: 0.3, roughness: 0.72 });
  boreDark.envMapIntensity = 0.2;
  return { dark, socket, nylon, brass, threadSteel, shellSteel, charcoal, raceSteel, whitePlastic, boreDark, all: [dark, socket, nylon, brass, threadSteel, shellSteel, charcoal, raceSteel, whitePlastic, boreDark] };
}

/* --------------------------------------------------------------- helpers */

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(geometry, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** Lathe a profile of [radius, axialX] pairs around the X axis. */
function latheX(points: Array<[number, number]>, segments = 56): THREE.BufferGeometry {
  const pts = points.map(([r, x]) => new THREE.Vector2(Math.max(0, r), x));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.rotateZ(-Math.PI / 2); // lathe +Y -> world +X
  return geo;
}

function ringX(innerR: number, outerR: number, x0: number, x1: number, material: THREE.Material): THREE.Mesh {
  return mesh(latheX([[innerR, x0], [outerR, x0], [outerR, x1], [innerR, x1], [innerR, x0]], 48), material);
}

function torusX(radius: number, tube: number, x: number, material: THREE.Material): THREE.Mesh {
  const geo = new THREE.TorusGeometry(radius, tube, 10, 44);
  geo.rotateY(Math.PI / 2); // torus axis Z -> X
  const m = mesh(geo, material);
  m.position.x = x;
  return m;
}

/** Internal-thread suggestion: three ridges inside a bore of radius boreR. */
function boreThreads(group: THREE.Group, boreR: number, pitchW: number, xs: number[], material: THREE.Material) {
  const tube = Math.max(0.008, pitchW * 0.24);
  for (const x of xs) group.add(torusX(Math.max(0.02, boreR - tube * 0.45), tube, x, material));
}

/**
 * Real hex-socket interior set into a lathe recess of radius `circumR`
 * (the hex corners meet the round recess wall; the flats and floor read as
 * the socket from every catalogue angle).
 */
function hexSocket(group: THREE.Group, kit: Kit, circumR: number, floorX: number, topX: number) {
  const depth = Math.max(0.02, floorX - topX);


  // Near-black round liner just inside the lathe recess wall so no bright
  // main-material wall shows between hex corners and the cavity reads as a hole.
  const liner = mesh(new THREE.CylinderGeometry(circumR * 0.995, circumR * 0.98, depth, 36, 1, true), kit.dark);
  liner.rotation.z = Math.PI / 2;
  liner.position.x = (floorX + topX) / 2;
  group.add(liner);
  const wall = mesh(new THREE.CylinderGeometry(circumR, circumR * 0.97, depth, 6, 1, true), kit.dark);
  wall.rotation.z = Math.PI / 2; // cylinder +Y -> -X (mouth)
  wall.position.x = (floorX + topX) / 2;
  group.add(wall);
  const floorGeo = new THREE.CircleGeometry(circumR * 1.01, 6);
  floorGeo.rotateY(-Math.PI / 2); // face -X (out of the head)
  const floor = mesh(floorGeo, kit.socket);
  floor.position.x = floorX - 0.0012; // just in front of the lathe floor disc
  group.add(floor);
  // Dark annulus over the mouth (hex aperture only): stops the bright far
  // recess wall from reading as a protruding cylinder at oblique angles.
  const mouthShape = new THREE.Shape();
  mouthShape.absarc(0, 0, circumR * 1.012, 0, Math.PI * 2, false);
  mouthShape.holes.push(hexPath(circumR * 0.99));
  const mouthGeo = new THREE.ShapeGeometry(mouthShape, 36);
  mouthGeo.rotateY(-Math.PI / 2); // face -X
  const mouth = mesh(mouthGeo, kit.dark);
  mouth.position.x = topX - 0.0012;
  group.add(mouth);
}

/** Flat strip bent over a dome of height function domeX(r) — slot / Phillips groove. */
function domeStrip(
  length: number, width: number, domeX: (r: number) => number, material: THREE.Material, crosswise = false,
): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(length, width, 24, 6);
  geo.rotateY(-Math.PI / 2); // plane -> ZY, normal -> -X
  if (crosswise) geo.rotateX(Math.PI / 2); // length along Y instead of Z
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i);
    const z = pos.getZ(i);
    pos.setX(i, domeX(Math.hypot(y, z)) - 0.0015);
  }
  geo.computeVertexNormals();
  return mesh(geo, material);
}

/** Sampled spherical-dome profile points from rim (headR, rimX) to centre (0, topX). */
function domePoints(headR: number, rimX: number, topX: number, steps = 6): Array<[number, number]> {
  const delta = Math.max(0.005, rimX - topX);
  const rs = (headR * headR + delta * delta) / (2 * delta);
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i += 1) {
    const r = headR * Math.cos((i / steps) * (Math.PI / 2));
    const x = topX + rs - Math.sqrt(Math.max(0, rs * rs - r * r));
    pts.push([r, i === steps ? topX : x]);
  }
  return pts;
}
function domeHeightFn(headR: number, rimX: number, topX: number): (r: number) => number {
  const delta = Math.max(0.005, rimX - topX);
  const rs = (headR * headR + delta * delta) / (2 * delta);
  return (r: number) => {
    const rr = Math.min(r, headR * 0.999);
    return topX + rs - Math.sqrt(Math.max(0, rs * rs - rr * rr));
  };
}

function hexPath(circumR: number): THREE.Path {
  const path = new THREE.Path();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * circumR;
    const y = Math.sin(a) * circumR;
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  path.closePath();
  return path;
}
function circlePath(r: number): THREE.Path {
  const p = new THREE.Path();
  p.absarc(0, 0, r, 0, Math.PI * 2, true);
  return p;
}
function hexShape(circumR: number): THREE.Shape {
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * circumR;
    const y = Math.sin(a) * circumR;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

/** Centre a geometry on the origin along X using its bounding box. */
function centreX(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  geo.computeBoundingBox();
  const b = geo.boundingBox!;
  geo.translate(-(b.min.x + b.max.x) / 2, 0, 0);
  return geo;
}
function minXAt(geo: THREE.BufferGeometry, x: number): THREE.BufferGeometry {
  geo.computeBoundingBox();
  geo.translate(x - geo.boundingBox!.min.x, 0, 0);
  return geo;
}

/* ------------------------------------------------------------- dimensions */

/** DIN 125-style plain washer proportions [bore mm, OD mm, thickness mm]. */
const WASHERS: Record<number, [number, number, number]> = {
  2: [2.2, 4.2, 0.4], 3: [3.2, 6.0, 0.5], 4: [4.3, 8.0, 0.8], 6: [6.4, 12.0, 1.6], 8: [8.4, 16.0, 1.6],
};
function washerDims(dMm: number): [number, number, number] {
  return WASHERS[Math.round(dMm)] ?? [dMm * 1.07, dMm * 2.0, dMm * 0.2];
}

/** Hex-nut across-flats / thickness tables [AF mm, thickness mm] by diameter. */
const NUT_TABLE: Record<number, [number, number]> = {
  2: [4.0, 1.6], 3: [5.5, 2.4], 4: [7.0, 3.2], 6: [10.0, 5.0], 8: [13.0, 6.5],
};
function nutTable(dMm: number): [number, number] {
  return NUT_TABLE[Math.round(dMm)] ?? [dMm * 1.75, dMm * 0.8];
}
function nutDims(p: Product, dMm: number): { afMm: number; tMm: number } {
  const [af, t] = nutTable(dMm);
  return {
    afMm: specNumber(p, 'Across flats', af),
    tMm: specNumber(p, 'Nut thickness', t),
  };
}

function photoFinish(p: Product): string {
  const t = p.fastenerType;
  if (t === 'Socket Head Cap Screw' || t === 'Ultraflat Head Socket Screw') return 'black-oxide';
  if (t.includes('Anchor Nut') || t.includes('Special Joint')) return 'hdg';
  if (t.includes('Rivet')) return 'zinc';
  return 'stainless';
}

/* --------------------------------------------------------------- shank */

/** Fully-threaded shank (as photographed) with a short chamfered tip. */
function threadedShank(lenW: number, shankR: number, pitchMm: number, material: THREE.Material, detail: 'high' | 'low'): THREE.Group {
  const group = new THREE.Group();
  const pitchW = Math.max(0.05, pitchMm * MM);
  const threadDepth = Math.min(shankR * 0.16, pitchW * 0.46);
  const coreR = shankR - threadDepth;
  const core = mesh(new THREE.CylinderGeometry(coreR, coreR, lenW, detail === 'low' ? 24 : 48), material);
  core.rotation.z = Math.PI / 2;
  group.add(core);

  const tipLen = pitchW * 0.9 + shankR * 0.16;
  const threadStart = -lenW / 2 + pitchW * 0.4;
  const threadEnd = lenW / 2 - tipLen - pitchW * 0.15;
  group.add(
    mesh(
      buildHelicalThread({
        coreRadius: coreR,
        depth: threadDepth,
        pitch: pitchW,
        length: Math.max(0.15, threadEnd - threadStart),
        start: threadStart,
        axis: 'x',
        stepsPerTurn: detail === 'low' ? 14 : 24,
        maxSteps: detail === 'low' ? 420 : 1000,
      }),
      material,
    ),
  );

  const tip = mesh(new THREE.CylinderGeometry(coreR, shankR * 0.55, tipLen, 32), material);
  tip.rotation.z = Math.PI / 2; // top (coreR) -> -X, small end -> +X tip
  tip.position.x = lenW / 2 - tipLen / 2 + 0.001;
  group.add(tip);
  return group;
}

/* ---------------------------------------------------------------- screws */

function screwHeadLathe(
  p: Product, d: Dimensions, kit: Kit, material: THREE.Material,
  headR: number, headH: number, allenMm: number, xU: number, kind: 'shcs' | 'ultra' | 'csk' | 'truss' | 'pan',
): THREE.Group {
  const group = new THREE.Group();
  // DoubleSide clone: lathe profile winding can cull the top-face annulus,
  // which would let the socket floor show through outside the opening.
  const headMat = (material as THREE.MeshStandardMaterial).clone();
  headMat.side = THREE.DoubleSide;
  headMat.roughness = Math.min(0.5, headMat.roughness + 0.14); // soften blown env hot-spots on flat faces
  kit.all.push(headMat);
  const topX = xU - headH;
  const circumR = (allenMm * MM) / Math.sqrt(3);
  const socketDepth = kind === 'ultra' ? headH * 0.62 : kind === 'csk' ? headH * 0.52 : headH * 0.56;
  const floorX = topX + socketDepth;
  const shankR = d.shankR;
  let pts: Array<[number, number]>;

  if (kind === 'shcs') {
    pts = [
      [0, xU], [shankR * 0.92, xU], [shankR * 1.1, xU - headH * 0.06], [headR * 0.97, xU],
      [headR, xU - headH * 0.1], [headR, topX + headH * 0.09], [headR * 0.94, topX],
      [circumR, topX], [circumR, floorX], [0, floorX],
    ];
    group.add(mesh(latheX(pts, 64), headMat));
    hexSocket(group, kit, circumR, floorX, topX);
  } else if (kind === 'ultra') {
    pts = [
      [0, xU], [shankR * 0.95, xU],
      [headR * 0.55, xU - headH * 0.38], [headR * 0.97, xU - headH * 0.78],
      [headR, xU - headH * 0.86], [headR, topX],
      [circumR, topX], [circumR, floorX], [0, floorX],
    ];
    group.add(mesh(latheX(pts, 64), headMat));
    hexSocket(group, kit, circumR, floorX, topX);
  } else if (kind === 'csk') {
    pts = [
      [0, xU], [shankR * 0.98, xU],
      [shankR + (headR - shankR) * 0.45, xU - headH * 0.45],
      [headR * 0.985, topX + headH * 0.05], [headR * 0.96, topX],
      [circumR, topX], [circumR, floorX], [0, floorX],
    ];
    group.add(mesh(latheX(pts, 64), headMat));
    hexSocket(group, kit, circumR, floorX, topX);
  } else if (kind === 'truss') {
    const rimX = xU - headH * 0.55;
    pts = [
      [0, xU], [shankR * 0.95, xU],
      [headR * 0.74, xU - headH * 0.16], [headR * 0.95, xU - headH * 0.42],
      ...domePoints(headR, rimX, topX, 7),
    ];
    group.add(mesh(latheX(pts, 64), headMat));
    const domeX = domeHeightFn(headR, rimX, topX);
    // Phillips cross recess (two tapered-looking grooves bent over the dome)
    const crossLen = d.diameter * 1.02 * MM;
    const crossW = d.diameter * 0.37 * MM;
    group.add(domeStrip(crossLen, crossW, domeX, kit.socket));
    group.add(domeStrip(crossLen, crossW, domeX, kit.socket, true));
  } else {
    // pan head with a single slot
    const rimX = xU - headH * 0.5;
    pts = [
      [0, xU], [shankR * 0.95, xU],
      [headR * 0.78, xU - headH * 0.2], [headR * 0.96, xU - headH * 0.44],
      ...domePoints(headR, rimX, topX, 7),
    ];
    group.add(mesh(latheX(pts, 64), headMat));
    const domeX = domeHeightFn(headR, rimX, topX);
    group.add(domeStrip(d.diameter * 1.72 * MM, d.diameter * 0.34 * MM, domeX, kit.socket));
  }
  return group;
}

function screw(p: Product, d: Dimensions, material: THREE.Material, kit: Kit, detail: 'high' | 'low'): THREE.Group {
  const group = new THREE.Group();
  const name = p.name.toLowerCase();
  const type = p.fastenerType;

  if (type === 'Countersunk Head Screw') {
    const headDmm = d.diameter * 1.95;
    const headHmm = ((headDmm - d.diameter) / 2) / Math.tan((50 * Math.PI) / 180); // 100° included
    const headR = mm(headDmm) / 2;
    const headH = mm(headHmm);
    const shankLen = Math.max(0.2, mm(d.length - headHmm));
    group.add(threadedShank(shankLen, d.shankR, d.pitch, material, detail));
    group.add(screwHeadLathe(p, d, kit, material, headR, headH, d.diameter * 0.72, -shankLen / 2, 'csk'));
    return group;
  }

  if (type === 'Ultraflat Head Socket Screw') {
    const headDmm = specNumber(p, 'Head diameter', 8.0);
    const headHmm = specNumber(p, 'Head height', 1.2);
    const allenMm = specNumber(p, 'Allen key size', 2.5);
    const shankLen = Math.max(0.2, mm(d.length - headHmm));
    group.add(threadedShank(shankLen, d.shankR, d.pitch, material, detail));
    group.add(screwHeadLathe(p, d, kit, material, mm(headDmm) / 2, mm(headHmm), allenMm, -shankLen / 2, 'ultra'));
    return group;
  }

  if (type === 'Phillips Head Screw') {
    const truss = name.includes('truss');
    const headDmm = d.diameter * (truss ? 2.3 : 1.95);
    const headHmm = d.diameter * (truss ? 0.62 : 0.82);
    const shankLen = mm(d.length);
    group.add(threadedShank(shankLen, d.shankR, d.pitch, material, detail));
    group.add(screwHeadLathe(p, d, kit, material, mm(headDmm) / 2, mm(headHmm), d.diameter * 0.5, -shankLen / 2, truss ? 'truss' : 'pan'));
    return group;
  }

  // Socket head cap screw (ISO 4762): straight head, hex socket, full thread in photos.
  const [afMm] = nutTable(d.diameter);
  const headDmm = specNumber(p, 'Head diameter', afMm);
  const headHmm = specNumber(p, 'Head height', d.diameter);
  const allenMm = specNumber(p, 'Allen key size', d.diameter * 0.75);
  const shankLen = mm(d.length);
  group.add(threadedShank(shankLen, d.shankR, d.pitch, material, detail));
  group.add(screwHeadLathe(p, d, kit, material, mm(headDmm) / 2, mm(headHmm), allenMm, -shankLen / 2, 'shcs'));
  return group;
}

/* ------------------------------------------------------------------ nuts */

function nut(p: Product, d: Dimensions, material: THREE.Material, kit: Kit, detail: 'high' | 'low'): THREE.Group {
  const group = new THREE.Group();
  const { afMm, tMm } = nutDims(p, d.diameter);
  const isNyloc = p.fastenerType.includes('Nyloc');
  const afW = mm(afMm);
  const r = afW / Math.sqrt(3) * 1.0; // corner radius; across flats = afW
  const boreR = d.shankR * 1.0;
  const thickness = mm(tMm);
  const bevel = Math.min(0.022, thickness * 0.16);

  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  shape.holes.push(circlePath(boreR));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, thickness - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.85,
    bevelSegments: detail === 'low' ? 1 : 2,
    curveSegments: 48,
  });
  geo.rotateY(Math.PI / 2);
  centreX(geo);
  group.add(mesh(geo, material));

  // Washer faces on both faces (the raised circular face in the photos).
  const faceOff = thickness / 2 + bevel * 0.55;
  const faceOuter = afW * 0.468;
  group.add(ringX(boreR * 1.01, faceOuter, faceOff - 0.006, faceOff + 0.008, material));
  group.add(ringX(boreR * 1.01, faceOuter, -faceOff - 0.008, -faceOff + 0.006, material));

  const pitchW = d.pitch * MM;
  if (isNyloc) {
    // Crimped collar tube on the +X face with a white nylon ring inside it.
    const collarH = thickness * 0.42;
    const collarR = afW * 0.44;
    const x0 = thickness / 2 - 0.015;
    const xTop = x0 + collarH;
    const rimIn = boreR + (collarR - boreR) * 0.4;
    group.add(mesh(latheX([
      [boreR, x0], [collarR, x0], [collarR, xTop - collarH * 0.16],
      [collarR * 0.93, xTop], [rimIn, xTop],
      [rimIn, xTop - collarH * 0.34], [boreR, xTop - collarH * 0.36], [boreR, x0],
    ], 56), material));
    // Nylon ring visible in the collar mouth.
    group.add(ringX(boreR * 1.04, rimIn * 0.99, xTop - collarH * 0.5, xTop - collarH * 0.1, kit.nylon));
    boreThreads(group, boreR, pitchW, [thickness / 2 - pitchW * 1.3, thickness / 2 - pitchW * 2.6], kit.threadSteel);
  } else {
    boreThreads(group, boreR, pitchW, [-thickness / 2 + pitchW * 1.2, 0, thickness / 2 - pitchW * 1.2], kit.threadSteel);
  }
  return group;
}

/* ---------------------------------------------------------------- washer */

function washer(p: Product, d: Dimensions, material: THREE.Material, detail: 'high' | 'low'): THREE.Group {
  const group = new THREE.Group();
  const [boreMm, odMm, tMm] = washerDims(d.diameter);
  const inner = mm(boreMm) / 2;
  const outer = mm(odMm) / 2;
  const tW = mm(tMm);
  const bevel = Math.min(0.012, tW * 0.22);
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, 0, Math.PI * 2, false);
  shape.holes.push(circlePath(inner));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.015, tW - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.9,
    bevelSegments: 1,
    curveSegments: detail === 'low' ? 40 : 72,
  });
  geo.rotateY(Math.PI / 2);
  centreX(geo);
  group.add(mesh(geo, material));
  return group;
}

/* ---------------------------------------------------------------- rivet */

/** Threaded rivet insert: flanged hollow body, splined outside, threaded bore. */
function rivet(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  const group = new THREE.Group();
  const dMm = d.diameter;
  const bodyR = mm(dMm * 1.6) / 2;
  const flangeR = mm(dMm * 2.45) / 2;
  const boreR = mm(dMm * 1.02) / 2;
  const bodyLen = mm(dMm * 3.5);
  const flangeT = mm(dMm * 0.2);
  const total = flangeT + bodyLen;

  const pts: Array<[number, number]> = [
    [boreR, 0], [flangeR * 0.95, 0], [flangeR, flangeT * 0.45], [flangeR, flangeT],
    [bodyR * 1.03, flangeT + 0.015], [bodyR, flangeT + bodyLen * 0.07],
    [bodyR, flangeT + bodyLen * 0.97], [bodyR * 0.93, total],
    [boreR * 1.14, total],
  ];
  // Internal thread: zig-zag ridges down the bore from the mouth.
  const pitchW = Math.max(0.04, d.pitch * MM);
  const steps = Math.max(3, Math.floor((bodyLen * 0.62) / (pitchW * 0.5)));
  for (let i = 1; i <= steps; i += 1) {
    const x = total - i * pitchW * 0.5;
    pts.push([i % 2 === 0 ? boreR : boreR + pitchW * 0.22, x]);
  }
  pts.push([boreR, flangeT], [boreR, 0]);
  group.add(mesh(latheX(pts, 56), material));

  // External anti-rotation splines along the body (vertical ribs in the photo).
  const ribCount = 28;
  const ribLen = bodyLen * 0.6;
  const ribW = Math.max(0.012, bodyR * 0.2);
  const ribGeo = new THREE.BoxGeometry(ribLen, 0.02, ribW);
  for (let i = 0; i < ribCount; i += 1) {
    const a = (i / ribCount) * Math.PI * 2;
    const rib = mesh(ribGeo, material);
    rib.position.set(flangeT + bodyLen * 0.42, Math.cos(a) * (bodyR + 0.002), Math.sin(a) * (bodyR + 0.002));
    rib.rotation.x = a;
    group.add(rib);
  }
  group.position.x = -total / 2;
  return group;
}

/* ------------------------------------------------------------ anchor nuts */

function plateShape(lenW: number, widW: number, holes: Array<[number, number, number]>, scalloped: boolean): THREE.Shape {
  const hw = widW / 2;
  const cy = Math.max(0.01, lenW / 2 - hw);
  const s = new THREE.Shape();
  s.moveTo(hw, cy);
  s.absarc(0, cy, hw, 0, Math.PI, false);
  if (scalloped) {
    s.quadraticCurveTo(-hw * 0.74, 0, -hw, -cy);
  } else {
    s.lineTo(-hw, -cy);
  }
  s.absarc(0, -cy, hw, Math.PI, Math.PI * 2, false);
  if (scalloped) {
    s.quadraticCurveTo(hw * 0.74, 0, hw, cy);
  } else {
    s.lineTo(hw, cy);
  }
  s.closePath();
  for (const [hx, hy, hr] of holes) {
    const hole = new THREE.Path();
    hole.absarc(hx, hy, hr, 0, Math.PI * 2, true);
    s.holes.push(hole);
  }
  return s;
}

function anchorNut(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  const group = new THREE.Group();
  const floating = p.fastenerType.includes('Floating');
  const dMm = d.diameter;
  const bossDiaMm = dMm * 2.0;
  const bossR = mm(bossDiaMm) / 2;
  const bossDiaW = mm(bossDiaMm);
  const bossH = bossDiaW * 0.85;
  const boreR = mm(dMm * 1.04) / 2;
  const plateLenW = bossDiaW * (floating ? 3.6 : 2.9);
  const plateWidW = bossDiaW * (floating ? 1.65 : 1.35);
  const plateT = mm(dMm * 0.22);
  const holeR = bossDiaW * 0.26;
  const holeY = plateLenW * 0.38;

  const shape = plateShape(plateLenW, plateWidW, [[0, holeY, holeR], [0, -holeY, holeR]], !floating);
  const bevel = 0.008;
  const plateGeo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, plateT - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.9,
    bevelSegments: 1,
    curveSegments: 36,
  });
  plateGeo.rotateY(Math.PI / 2); // thickness -> X, length -> Y
  centreX(plateGeo);
  group.add(mesh(plateGeo, material));
  const plateTop = plateT / 2 + bevel * 0.5;

  // Central threaded boss (lathe ring with countersunk mouth).
  const x0 = plateTop - 0.02;
  const xTop = x0 + bossH;
  group.add(mesh(latheX([
    [boreR, x0], [bossR * 0.94, x0], [bossR, x0 + bossH * 0.16],
    [bossR, xTop - bossH * 0.12], [bossR * 0.95, xTop],
    [boreR * 1.2, xTop], [boreR, xTop - bossH * 0.14], [boreR, x0],
  ], 48), material));
  boreThreads(group, boreR, d.pitch * MM, [xTop - bossH * 0.3, xTop - bossH * 0.52], kit.threadSteel);

  if (floating) {
    // Rectangular floating nut block shoulders either side of the boss.
    const block = mesh(new THREE.BoxGeometry(bossH * 0.42, bossDiaW * 1.3, bossDiaW * 0.85), kit.shellSteel);
    block.position.set(plateTop + bossH * 0.12, 0, 0);
    group.add(block);
    // Cage straps folding over the plate edges beside the boss.
    const strapR = plateWidW * 0.5;
    for (const side of [-1, 1]) {
      const strap = mesh(new THREE.CylinderGeometry(strapR, strapR, bossDiaW * 0.34, 28, 1, true, 0, Math.PI), kit.shellSteel);
      strap.position.set(plateTop, side * bossDiaW * 0.62, 0);
      group.add(strap);
    }
  } else {
    // Formed humps flanking the boss across the plate width.
    const humpR = bossDiaW * 0.34;
    for (const side of [-1, 1]) {
      const hump = mesh(new THREE.CylinderGeometry(humpR, humpR, bossDiaW * 0.8, 24, 1, true, 0, Math.PI), kit.shellSteel);
      hump.position.set(plateTop, 0, side * bossDiaW * 0.62);
      group.add(hump);
    }
  }
  return group;
}

/* --------------------------------------------------------- special joints */

function sphericalBearing(p: Product, d: Dimensions, kit: Kit): THREE.Group {
  const group = new THREE.Group();
  // Outer ring: grooved OD, chamfered faces, spherical bore (Rs = 0.44).
  const outerPts: Array<[number, number]> = [
    [0.347, -0.27], [0.40, -0.28], [0.50, -0.28], [0.53, -0.21],
    [0.53, -0.075], [0.497, -0.03], [0.497, 0.035], [0.53, 0.08],
    [0.53, 0.21], [0.505, 0.27], [0.42, 0.28], [0.347, 0.27],
    [0.401, 0.18], [0.431, 0.09], [0.44, 0], [0.431, -0.09], [0.401, -0.18], [0.347, -0.27],
  ];
  group.add(mesh(latheX(outerPts, 64), kit.charcoal));
  // Inner race protruding from the front face with a straight bore.
  const racePts: Array<[number, number]> = [
    [0.27, -0.20], [0.385, -0.20], [0.424, -0.10], [0.435, 0], [0.424, 0.10], [0.386, 0.20],
    [0.315, 0.30], [0.295, 0.335], [0.27, 0.34], [0.27, -0.20],
  ];
  group.add(mesh(latheX(racePts, 64), kit.raceSteel));
  // Lubrication hole in the outer groove.
  const lubeGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.07, 16);
  lubeGeo.rotateX(Math.PI / 2);
  const lube = mesh(lubeGeo, kit.boreDark);
  lube.position.set(0, 0, 0.49);
  group.add(lube);
  return group;
}

function rodEnd(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  const group = new THREE.Group();
  const eyeR = 0.42;
  const boreR = 0.19;
  const thick = 0.34;

  // Eye housing: pierced disc (real bore), bore axis = Z as photographed.
  const eyeShape = new THREE.Shape();
  eyeShape.absarc(0, 0, eyeR, 0, Math.PI * 2, false);
  eyeShape.holes.push(circlePath(0.30));
  const bevel = 0.014;
  const eyeGeo = new THREE.ExtrudeGeometry(eyeShape, {
    depth: thick - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.9,
    bevelSegments: 1,
    curveSegments: 56,
  });
  eyeGeo.computeBoundingBox();
  eyeGeo.translate(0, 0, -(eyeGeo.boundingBox!.min.z + eyeGeo.boundingBox!.max.z) / 2);
  group.add(mesh(eyeGeo, material));

  // Brass liner rings on both faces + steel race tube inside the bore.
  for (const side of [-1, 1]) {
    const linerShape = new THREE.Shape();
    linerShape.absarc(0, 0, 0.295, 0, Math.PI * 2, false);
    linerShape.holes.push(circlePath(0.205));
    const linerGeo = new THREE.ExtrudeGeometry(linerShape, { depth: 0.022, bevelEnabled: false, curveSegments: 48 });
    const liner = mesh(linerGeo, kit.brass);
    liner.position.z = side > 0 ? thick / 2 - 0.012 : -thick / 2 - 0.01;
    group.add(liner);
  }
  const raceGeo = latheX([[boreR, -0.16], [0.285, -0.16], [0.29, 0], [0.285, 0.16], [boreR, 0.16], [boreR, -0.16]], 48);
  raceGeo.rotateY(Math.PI / 2); // axis X -> Z
  group.add(mesh(raceGeo, kit.raceSteel));

  // Tapered body from the eye to the hex collar.
  const body = mesh(new THREE.CylinderGeometry(0.21, 0.25, 0.95, 36), material);
  body.rotation.z = Math.PI / 2; // top (r 0.21) -> -X eye side
  body.position.x = 0.72;
  group.add(body);
  const blend = mesh(new THREE.SphereGeometry(0.25, 36, 24), material);
  blend.scale.set(1.25, 1, 0.66);
  blend.position.x = 0.4;
  group.add(blend);

  // Hex collar with a real through-bore and dark threaded interior.
  const collarShape = hexShape(0.30);
  collarShape.holes.push(circlePath(0.135));
  const collarGeo = new THREE.ExtrudeGeometry(collarShape, {
    depth: 0.32, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 1, curveSegments: 36,
  });
  collarGeo.rotateY(Math.PI / 2);
  minXAt(collarGeo, 0.95);
  group.add(mesh(collarGeo, material));
  const boreFloorGeo = new THREE.CircleGeometry(0.135, 32);
  boreFloorGeo.rotateY(Math.PI / 2); // face +X
  const boreFloor = mesh(boreFloorGeo, kit.boreDark);
  boreFloor.position.x = 0.98;
  group.add(boreFloor);
  boreThreads(group, 0.135, 0.09, [1.08, 1.16, 1.24], kit.threadSteel);

  // EBRM only: brass grease nipple on the body beside the eye (as photographed).
  if (p.name.includes('EBRM')) {
    const nipGeo = new THREE.CylinderGeometry(0.032, 0.04, 0.1, 16);
    nipGeo.rotateX(Math.PI / 2);
    const nip = mesh(nipGeo, kit.brass);
    nip.position.set(0.45, 0, 0.24);
    group.add(nip);
    const tip = mesh(new THREE.SphereGeometry(0.033, 16, 12), kit.brass);
    tip.position.set(0.45, 0, 0.295);
    group.add(tip);
  }
  return group;
}

function specialJoint(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  if (p.fastenerType.includes('Spherical') || p.name.toLowerCase().includes('bearing')) {
    return sphericalBearing(p, d, kit);
  }
  return rodEnd(p, d, material, kit);
}

/* -------------------------------------------------------- quarter-turn */

function qtStud(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  const group = new THREE.Group();
  const headR = 0.42;
  const shankR = 0.20;
  const topX = -0.19;
  // Domed slotted head (lathe) with a flat-top slot strip.
  group.add(mesh(latheX([
    [0, topX], [headR * 0.8, topX], [headR * 0.97, topX + 0.035], [headR, -0.1],
    [headR * 0.98, -0.03], [shankR * 1.18, -0.005], [shankR, 0], [0, 0],
  ], 56), material));
  group.add(domeStrip(headR * 1.55, 0.1, () => topX, kit.socket));
  // Translucent white collar behind the head (visible in the photo).
  const collarGeo = new THREE.CylinderGeometry(headR * 0.82, headR * 0.82, 0.13, 48);
  collarGeo.rotateZ(Math.PI / 2);
  const collar = mesh(collarGeo, kit.whitePlastic);
  collar.position.x = 0.075;
  group.add(collar);
  // Plain shank with chamfered tip and a cross pin near the tip.
  const shankGeo = new THREE.CylinderGeometry(shankR, shankR, 0.8, 36);
  shankGeo.rotateZ(Math.PI / 2);
  const shank = mesh(shankGeo, material);
  shank.position.x = 0.5;
  group.add(shank);
  const tipGeo = new THREE.CylinderGeometry(shankR, shankR * 0.62, 0.09, 36);
  tipGeo.rotateZ(Math.PI / 2);
  const tip = mesh(tipGeo, material);
  tip.position.x = 0.945;
  group.add(tip);
  const pin = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.62, 20), material);
  pin.position.x = 0.78;
  group.add(pin);
  return group;
}

function qtReceptacle(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  const group = new THREE.Group();
  const headR = 0.52;
  const neckR = 0.30;
  const bodyR = 0.36;
  const topX = -0.62;
  group.add(mesh(latheX([
    [0, topX], [headR * 0.9, topX], [headR, topX + 0.05], [headR, topX + 0.11],
    [neckR * 1.28, topX + 0.15], [neckR, topX + 0.19], [neckR, -0.30],
    [bodyR * 0.92, -0.27], [bodyR, -0.22], [bodyR, 0.40],
    [bodyR * 0.88, 0.52], [bodyR * 0.5, 0.59], [0, 0.61],
  ], 56), material));
  group.add(domeStrip(headR * 1.5, 0.11, () => topX, kit.socket));

  // Cam window wraps on the front and back of the body, with the internal
  // barrel end visible through it (as photographed).
  const winShape = new THREE.Shape();
  winShape.moveTo(-0.16, 0.17);
  winShape.lineTo(0.26, 0.17);
  winShape.quadraticCurveTo(0.33, 0.17, 0.31, 0.02);
  winShape.quadraticCurveTo(0.28, -0.14, 0.06, -0.23);
  winShape.quadraticCurveTo(-0.16, -0.27, -0.2, -0.08);
  winShape.quadraticCurveTo(-0.22, 0.08, -0.16, 0.17);
  for (const side of [1, -1]) {
    const geo = new THREE.ShapeGeometry(winShape, 18);
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    const R = bodyR + 0.004;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const th = y / R;
      pos.setXYZ(i, x, R * Math.sin(th), side * R * Math.cos(th));
    }
    geo.computeVertexNormals();
    group.add(mesh(geo, kit.boreDark));
    const barrelGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.36, 28);
    barrelGeo.rotateZ(Math.PI / 2);
    const barrel = mesh(barrelGeo, kit.threadSteel);
    barrel.position.set(0.1, -0.1, side * (bodyR - 0.13));
    group.add(barrel);
  }
  return group;
}

function qtRetainer(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  const group = new THREE.Group();
  const lenW = 1.36;
  const widW = 0.6;
  const shape = plateShape(lenW, widW, [[0, 0.5, 0.068], [0, -0.5, 0.068], [0, 0, 0.21]], false);
  const bevel = 0.006;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.04, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.9, bevelSegments: 1, curveSegments: 40,
  });
  geo.rotateY(Math.PI / 2);
  centreX(geo);
  group.add(mesh(geo, material));
  const plateTop = 0.026;
  // Two spring-clip straps arching over the centre hole.
  for (const side of [-1, 1]) {
    const clip = mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.17, 28, 1, true, 0, Math.PI), kit.shellSteel);
    clip.position.set(plateTop, side * 0.17, 0);
    group.add(clip);
  }
  return group;
}

function quarterTurn(p: Product, d: Dimensions, material: THREE.Material, kit: Kit): THREE.Group {
  const name = p.name.toLowerCase();
  if (name.includes('receptacle')) return qtReceptacle(p, d, material, kit);
  if (name.includes('retainer')) return qtRetainer(p, d, material, kit);
  return qtStud(p, d, material, kit);
}

/* ----------------------------------------------------------------- build */

/** Overall size of the finished model (world units) for camera framing. */
function approxSize(p: Product): number {
  const d = productDimensions(p);
  const type = p.fastenerType;
  if (type.includes('Washer')) {
    const [, odMm] = washerDims(d.diameter);
    return mm(odMm);
  }
  if (type.includes('Anchor Nut')) {
    const floating = type.includes('Floating');
    return mm(d.diameter * 2.0) * (floating ? 3.6 : 2.9);
  }
  if (type.includes('Rivet')) {
    return mm(d.diameter * 3.5) + mm(d.diameter * 2.45);
  }
  if (type.includes('Special Joint') || p.category === 'special-joints') {
    return p.name.toLowerCase().includes('bearing') ? 1.15 : 1.85;
  }
  if (type.includes('Quarter-Turn') || p.category === 'quarter-turn-fasteners') {
    const n = p.name.toLowerCase();
    return n.includes('retainer') ? 1.45 : n.includes('receptacle') ? 1.35 : 1.55;
  }
  if (type.includes('Nut')) {
    const { afMm, tMm } = nutDims(p, d.diameter);
    const collar = type.includes('Nyloc') ? mm(tMm) * 0.42 : 0;
    return Math.max(mm(afMm) * 1.155, mm(tMm) + collar);
  }
  if (type === 'Countersunk Head Screw') {
    return Math.max(mm(d.length), mm(d.diameter * 1.95));
  }
  if (type === 'Ultraflat Head Socket Screw') {
    return Math.max(mm(d.length), mm(specNumber(p, 'Head diameter', 8.0)));
  }
  if (type === 'Phillips Head Screw') {
    const truss = p.name.toLowerCase().includes('truss');
    return Math.max(mm(d.length), mm(d.diameter * (truss ? 2.3 : 1.95)));
  }
  return d.shankLen + d.headH;
}

/** Camera-distance multiplier so every SKU frames consistently, however small or large. */
export function productFitScale(p: Product): number {
  return Math.min(2.6, Math.max(0.32, approxSize(p) / 1.3));
}

/**
 * Which axial side carries the feature the head / three-quarter cameras must
 * face: every screw head sits at -X, while nut collars, anchor bosses, rivet
 * mouths and retainer clips face +X.
 */
export function productFeatureSide(p: Product): 1 | -1 {
  const t = p.fastenerType;
  if (
    t === 'Socket Head Cap Screw' || t === 'Ultraflat Head Socket Screw' ||
    t === 'Phillips Head Screw' || t === 'Countersunk Head Screw'
  ) return -1;
  const n = p.name.toLowerCase();
  if (t.includes('Quarter-Turn') && (n.includes('receptacle') || n.includes('bolt'))) return -1;
  return 1;
}

/** Build a centred fastener along the X axis, shaped from the SKU's own specs and catalogue photo. */
export function buildProductFastener(
  product: Product,
  material: THREE.Material,
  detail: 'high' | 'low' = 'high',
): THREE.Group {
  const d = productDimensions(product);
  const finish = photoFinish(product);
  const kit = makeKit(finish === 'black-oxide');
  const extras: THREE.Material[] = kit.all; // live reference: builders may push clones during construction
  let mainMat = material;
  if (finish !== 'stainless') {
    mainMat = steelMaterial(finish);
    if (finish === 'black-oxide') (mainMat as THREE.MeshStandardMaterial).envMapIntensity = 1.35; // keep edges readable on the dark studio
    extras.push(mainMat);
  }

  const type = product.fastenerType;
  if (finish === 'stainless' || finish === 'zinc') {
    // Catalogue photos are shot on white with wraparound softboxes; on the dark
    // studio a perfect mirror metal goes black. Slightly open the finish so
    // flat faces keep a believable silver read (still clearly metallic).
    const pm = mainMat as THREE.MeshStandardMaterial;
    pm.metalness = Math.min(pm.metalness, 0.88);
    pm.roughness = Math.min(0.52, pm.roughness + (type.includes('Rivet') ? 0.18 : 0.1));
    pm.envMapIntensity = Math.max(pm.envMapIntensity, 1.3);
  }
  let group: THREE.Group;
  if (type.includes('Washer')) {
    group = washer(product, d, mainMat, detail);
  } else if (type.includes('Anchor Nut')) {
    group = anchorNut(product, d, mainMat, kit);
  } else if (type.includes('Nut')) {
    group = nut(product, d, mainMat, kit, detail);
  } else if (type.includes('Rivet')) {
    group = rivet(product, d, mainMat, kit);
  } else if (type.includes('Special Joint') || product.category === 'special-joints') {
    group = specialJoint(product, d, mainMat, kit);
  } else if (type.includes('Quarter-Turn') || product.category === 'quarter-turn-fasteners') {
    group = quarterTurn(product, d, mainMat, kit);
  } else {
    group = screw(product, d, mainMat, kit, detail);
  }
  const box = new THREE.Box3().setFromObject(group);
  const center = box.getCenter(new THREE.Vector3());
  group.position.sub(center);
  group.userData.extraMaterials = extras;
  group.userData.approxSize = approxSize(product);
  return group;
}

/** Free only geometries/materials created by this foundry, not shared scene assets. */
export function disposeProductFastener(group: THREE.Group) {
  group.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.isMesh) m.geometry.dispose();
  });
  const extras = group.userData.extraMaterials as THREE.Material[] | undefined;
  extras?.forEach((m) => m.dispose());
}
