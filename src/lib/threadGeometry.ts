import * as THREE from 'three';

type Axis = 'x' | 'y';

type ThreadOptions = {
  /** Radius of the un-threaded core (minor diameter / 2). */
  coreRadius: number;
  /** Radial height of the thread ridge (major radius - core radius). */
  depth: number;
  /** Axial distance covered by one full revolution. */
  pitch: number;
  /** Length of the threaded section. */
  length: number;
  /** Axial coordinate where the thread starts. */
  start: number;
  axis?: Axis;
  /** Rings per revolution; lower values are used for mobile LOD. */
  stepsPerTurn?: number;
  /** Hard cap so very long small-pitch screws stay cheap to draw. */
  maxSteps?: number;
};

/**
 * Build a real helical thread ridge.
 *
 * The old implementation swept a round tube along a helix, which reads as a
 * coil spring. This builds a solid helical ribbon with a trapezoidal thread
 * profile (flat crest, angled flanks, root fillet) that sits on the core
 * cylinder, mirroring how a rolled/cut metric thread actually looks.
 */
export function buildHelicalThread({
  coreRadius,
  depth,
  pitch,
  length,
  start,
  axis = 'y',
  stepsPerTurn = 24,
  maxSteps = 1200,
}: ThreadOptions): THREE.BufferGeometry {
  const safePitch = Math.max(pitch, 0.001);
  const safeLength = Math.max(length, safePitch * 0.5);
  const turns = safeLength / safePitch;
  const steps = Math.max(16, Math.min(maxSteps, Math.ceil(turns * stepsPerTurn)));

  // Trapezoidal cross-section in (radial, axial) local coordinates.
  const width = Math.min(safePitch * 0.58, depth * 6);
  const profile: Array<[number, number]> = [
    [0, -width / 2],
    [depth * 0.72, -width * 0.28],
    [depth, -width * 0.14],
    [depth, width * 0.14],
    [depth * 0.72, width * 0.28],
    [0, width / 2],
  ];
  const ringSize = profile.length;

  const positions: number[] = [];
  const indices: number[] = [];

  const cos = Math.cos;
  const sin = Math.sin;

  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const axial = start + safeLength * t;
    const angle = t * turns * Math.PI * 2;

    // Fade the ridge into the core at both ends so the thread has a run-out
    // instead of a hard, spring-like cut.
    const fade = Math.min(1, t / 0.035, (1 - t) / 0.035);

    const c = cos(angle);
    const s = sin(angle);
    const cx = axis === 'y' ? c * coreRadius : axial;
    const cy = axis === 'y' ? axial : c * coreRadius;
    const cz = axis === 'y' ? s * coreRadius : s * coreRadius;

    for (const [r, a] of profile) {
      const ridge = r * fade;
      if (axis === 'y') {
        positions.push(cx + c * ridge, cy + a, cz + s * ridge);
      } else {
        positions.push(cx + a, cy + c * ridge, cz + s * ridge);
      }
    }
  }

  for (let i = 0; i < steps; i += 1) {
    for (let p = 0; p < ringSize; p += 1) {
      const next = (p + 1) % ringSize;
      const a = i * ringSize + p;
      const b = i * ringSize + next;
      const c = (i + 1) * ringSize + next;
      const d = (i + 1) * ringSize + p;
      indices.push(a, b, c, a, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  orientOutward(geometry, axis);
  geometry.computeVertexNormals();
  return geometry;
}

/** Flip triangle winding if the generated normals point into the core. */
function orientOutward(geometry: THREE.BufferGeometry, axis: Axis) {
  const index = geometry.getIndex();
  if (!index) return;
  const position = geometry.getAttribute('position') as THREE.BufferAttribute;

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const radial = new THREE.Vector3();
  let score = 0;

  for (let i = 0; i < index.count; i += 3) {
    a.fromBufferAttribute(position, index.getX(i));
    b.fromBufferAttribute(position, index.getX(i + 1));
    c.fromBufferAttribute(position, index.getX(i + 2));
    normal.copy(b).sub(a).cross(c.clone().sub(a));
    const mx = (a.x + b.x + c.x) / 3;
    const my = (a.y + b.y + c.y) / 3;
    const mz = (a.z + b.z + c.z) / 3;
    if (axis === 'y') radial.set(mx, 0, mz);
    else radial.set(0, my, mz);
    score += normal.dot(radial);
  }

  if (score < 0) {
    for (let i = 0; i < index.count; i += 3) {
      const second = index.getX(i + 1);
      index.setX(i + 1, index.getX(i + 2));
      index.setX(i + 2, second);
    }
    index.needsUpdate = true;
  }
}
