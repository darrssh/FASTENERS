import { Suspense, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useCatalog } from '../../hooks/useCatalog';
import { materials, type MaterialInfo } from '../../data/categories';
import { DEFAULT_MATERIAL_NAME } from '../../data/products';
import { HeroBolt } from '../hero/HeroBolt';
import { ErrorBoundary } from '../ui/ErrorBoundary';
import { StudioLighting } from '../hero/HeroLighting';
import { useReveal } from '../../hooks/useScrollProgress';
import { useInView } from '../../hooks/useInView';
import { useMediaQuery } from '../../hooks/useMediaQuery';

type Props = {
  reducedMotion?: boolean;
  isMobile?: boolean;
};

type GradePreset = {
  id: string;
  grade: string;
  finishId: string;
  blurb: string;
};

/** Catalogue grades. The base material is always Standard Material (STD). */
const GRADE_PRESETS: GradePreset[] = [
  { id: 'standard', grade: 'Standard', finishId: 'stainless', blurb: 'The default catalogue grade for general-purpose assemblies. Selected unless a higher grade is required by the joint.' },
  { id: 'a2', grade: 'A2', finishId: 'carbon', blurb: 'Austenitic stainless grade for indoor and mildly corrosive environments. Available on every screw, nut, washer and rivet family.' },
  { id: 'a4', grade: 'A4', finishId: 'alloy', blurb: 'Marine-grade stainless for washdown, chemical and coastal service. Recorded against the cart line and order.' },
  { id: 'a4-80', grade: 'A4-80', finishId: 'zinc', blurb: 'High-strength A4 variant used where clamp load matters. Select it on the product page before adding to cart.' },
  { id: 'aisi-302', grade: 'AISI 302', finishId: 'hdg', blurb: 'Spring-temper stainless used on the catalogue’s specialised parts. Shown with its exact standard and part code.' },
];

/** Keep one-finger page scroll on touch screens; rotate with two fingers. */
function MaterialControls({ reducedMotion }: { reducedMotion: boolean }) {
  const coarse = useMediaQuery('(pointer: coarse)');
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    if (coarse) gl.domElement.style.touchAction = 'pan-y';
    return () => { gl.domElement.style.touchAction = ''; };
  }, [coarse, gl]);
  return (
    <OrbitControls
      enablePan={false}
      autoRotate={!reducedMotion}
      autoRotateSpeed={1}
      minDistance={2.5}
      maxDistance={9}
      target={[0.4, -0.1, 0]}
      touches={coarse ? { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE } : undefined}
    />
  );
}

/** Material & grade showcase: one standard material, visible selectable grades. */
export function MaterialsSection({ reducedMotion = false, isMobile = false }: Props) {
  const { products } = useCatalog();
  const [active, setActive] = useState(GRADE_PRESETS[0].id);
  const current = GRADE_PRESETS.find((g) => g.id === active) ?? GRADE_PRESETS[0];
  const preview: MaterialInfo = materials.find((m) => m.id === current.finishId) ?? materials[0];
  const ref = useReveal<HTMLElement>(true);
  const { ref: viewRef, inView, near } = useInView<HTMLDivElement>(0.05, '700px');

  return (
    <section ref={ref} className="relative overflow-x-clip border-t hairline bg-ink-900" aria-label="Standard material and grades">
      <div className="pointer-events-none absolute -left-24 top-1/3 select-none font-display text-[20vw] font-bold leading-none text-white/[0.025]" aria-hidden data-parallax="40">
        GRADE
      </div>
      <div className="shell grid gap-10 py-24 md:grid-cols-2 md:py-32">
        <div className="min-w-0 md:sticky md:top-28 md:self-start">
          <p className="eyebrow" data-reveal>Material system · 04</p>
          <h2 className="display-section mt-3 text-balance" data-reveal>One standard material. <span className="serif-accent brass-text">Visible grades.</span></h2>
          <p className="mt-4 max-w-lg text-[15px] text-muted" data-reveal>
            Every one of the {products.length} listings is supplied in <strong className="text-paper">{DEFAULT_MATERIAL_NAME}</strong> —
            no anodised or substituted material. On each product page you choose the listed grade, and the material
            name and grade are recorded with your cart line.
          </p>
          {/* Toggle-button group, not tabs: no tabpanel/keyboard contract to honor.
              Phone uses an aligned 2-column grid with the long final option
              spanning both columns; sm+ keeps the natural wrapping pill row. */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Catalogue grade selector" data-reveal>
            {GRADE_PRESETS.map((g, i) => {
              const swatch = (materials.find((m) => m.id === g.finishId) ?? materials[0]).swatch;
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={active === g.id}
                  onClick={() => setActive(g.id)}
                  className={`inline-flex min-h-[48px] w-full items-center justify-start gap-2 rounded-full border px-3 py-2.5 text-left text-[12px] font-semibold leading-tight transition-all duration-300 hover:-translate-y-0.5 sm:w-auto sm:justify-center sm:px-4 sm:text-[13px] ${
                    i === GRADE_PRESETS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  } ${
                    active === g.id ? 'border-brass bg-brass/15 text-paper shadow-glow' : 'hairline text-muted hover:border-brass/40 hover:text-paper'
                  }`}
                >
                  <span className="inline-block h-4 w-4 shrink-0 rounded-full border border-white/20" style={{ background: swatch }} aria-hidden />
                  <span className="min-w-0">{g.grade}</span>
                </button>
              );
            })}
          </div>
          <div className="card-premium mt-6 p-5" data-reveal aria-live="polite">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-lg border border-brass/30" style={{ background: preview.swatch }} aria-hidden />
              <div>
                <h3 className="font-display text-xl font-bold">{DEFAULT_MATERIAL_NAME}</h3>
                <p className="text-[12px] tracking-[0.14em] text-brass">GRADE {current.grade.toUpperCase()}</p>
              </div>
            </div>
            <dl className="mt-4 grid gap-3 text-[13px] sm:grid-cols-2">
              <div>
                <dt className="eyebrow">Base material</dt>
                <dd className="mt-1 text-muted">Standard (as supplied)</dd>
              </div>
              <div>
                <dt className="eyebrow">Selected grade</dt>
                <dd className="mt-1 text-muted">{current.grade}</dd>
              </div>
              <div>
                <dt className="eyebrow">Where it is set</dt>
                <dd className="mt-1 text-muted">Product page → material &amp; grade selector</dd>
              </div>
              <div>
                <dt className="eyebrow">Where it is recorded</dt>
                <dd className="mt-1 text-muted">Cart line, order and admin inbox</dd>
              </div>
            </dl>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">{current.blurb}</p>
            <p className="mt-2 text-[11px] leading-relaxed text-muted-dim">
              The 3D surface is an illustrative preview only; it is not a material or finish specification.
            </p>
          </div>
        </div>
        <div data-reveal data-reveal-clip className="min-w-0">
          <ErrorBoundary>
            <div ref={viewRef} className="card-premium relative h-[320px] w-full overflow-hidden sm:h-[380px] md:h-[560px]" aria-label={`Illustrative bolt preview for grade ${current.grade}`}>
              {near ? (
                <Canvas
                  dpr={isMobile ? [1, 1.25] : [1, 1.75]}
                  camera={{ position: [3.2, 1.5, 4.4], fov: 35 }}
                  gl={{ antialias: !isMobile, alpha: true }}
                  frameloop={inView ? 'always' : 'never'}
                >
                  <Suspense fallback={null}>
                    <StudioLighting shadows={!isMobile} />
                    <HeroBolt finishId={preview.id} isMobile={isMobile} />
                    <MaterialControls reducedMotion={reducedMotion} />
                  </Suspense>
                </Canvas>
              ) : (
                <div className="absolute inset-0" aria-hidden />
              )}
              <p className="absolute bottom-3 left-1/2 max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-full border border-brass/30 bg-black/60 px-3 py-1 text-center text-[10px] leading-tight tracking-[0.12em] text-brass-light backdrop-blur sm:text-[11px] sm:tracking-[0.18em]">
                STANDARD MATERIAL · GRADE {current.grade.toUpperCase()} · ILLUSTRATIVE SURFACE
              </p>
            </div>
          </ErrorBoundary>
        </div>
      </div>
    </section>
  );
}
