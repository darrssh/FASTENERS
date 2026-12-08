import { useEffect, useRef, useState } from 'react';

/**
 * Observe element visibility — used to lazy-mount and pause off-screen 3D
 * canvases so below-the-fold WebGL contexts are never created on page load.
 *
 * - `inView`: strict intersection (threshold) — drives frameloop on/off.
 * - `near`: latching signal from a second observer expanded by `nearMargin`
 *   (e.g. '700px') — becomes true shortly *before* the element scrolls into
 *   view and stays true, so callers can mount the canvas only when near.
 *   Without IntersectionObserver support it defaults to true (mount now).
 */
export function useInView<T extends HTMLElement>(threshold = 0.05, nearMargin = '0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(true);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? true), {
      threshold,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: nearMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [nearMargin]);

  return { ref, inView, near };
}
