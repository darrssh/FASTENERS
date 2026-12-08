import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { HeroBolt } from './HeroBolt';
import { StudioLighting } from './HeroLighting';
import { AimCamera } from './AimCamera';
import { useInView } from '../../hooks/useInView';

type Props = {
  finishId?: string;
  reducedMotion?: boolean;
  isMobile?: boolean;
  onError?: () => void;
};

/**
 * Hero 3D visual — lives in its own right-hand zone (no text overlay, so
 * overlap is structurally impossible). Camera aims at the bolt center;
 * distance ≈ 7.2 → bolt fills the zone without cropping or looming.
 */
export function HeroScene({ finishId = 'stainless', reducedMotion = false, isMobile = false, onError }: Props) {
  // Pause rendering while the hero is scrolled away or the tab is hidden —
  // the canvas stays mounted (it's the above-fold visual) but stops costing frames.
  const { ref: containerRef, inView } = useInView<HTMLDivElement>(0.02);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pageVisible, setPageVisible] = useState(() => typeof document === 'undefined' || !document.hidden);
  useEffect(() => {
    const fn = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', fn);
    return () => document.removeEventListener('visibilitychange', fn);
  }, []);
  return (
    <div ref={containerRef} className="h-full w-full overflow-hidden">
    <Canvas
      ref={canvasRef}
      dpr={isMobile ? [1, 1.25] : [1, 2]}
      frameloop="always"
      camera={{ position: isMobile ? [4.4, 1.9, 5.9] : [4.2, 1.8, 5.6], fov: 35 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        // Context creation already succeeded when this runs; real WebGL-missing
        // handling is the webglAvailable() gate + onError prop.
        gl.shadowMap.enabled = !isMobile;
        gl.shadowMap.type = THREE.PCFSoftShadowMap;
        if (!gl.getContext()) onError?.();
        // Force canvas size to fill parent and ensure it's displayed
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.style.width = '100%';
          canvas.style.height = '100%';
          canvas.style.display = 'block';
          canvas.width = canvas.offsetWidth * window.devicePixelRatio;
          canvas.height = canvas.offsetHeight * window.devicePixelRatio;
          window.addEventListener('resize', () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
          });
        }
      }}
      onError={onError}
      aria-hidden
    >
      <Suspense fallback={null}>
        <AimCamera target={[0, 0, 0]} />
        <StudioLighting shadows={!isMobile} />
        {reducedMotion || isMobile ? (
          <HeroBolt finishId={finishId} shift={[0, 0, 0]} isMobile={isMobile} />
        ) : (
          <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.35} floatingRange={[-0.08, 0.08]}>
            <HeroBolt finishId={finishId} shift={[0, 0, 0]} isMobile={isMobile} />
          </Float>
        )}
        {!isMobile && <ContactShadows position={[0, -1.6, 0]} opacity={0.55} scale={10} blur={2.4} far={4} color="#000000" />}
      </Suspense>
    </Canvas>
    </div>
  );
}
