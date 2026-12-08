import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCatalog } from '../../hooks/useCatalog';
import { ProductCard } from '../products/ProductCard';
import { useReveal } from '../../hooks/useScrollProgress';

/** Interactive product showcase — horizontal scroll rail on desktop, grid on mobile. */
export function ShowcaseSection() {
  const { products } = useCatalog();
  const ref = useReveal<HTMLElement>(true);
  const railRef = useRef<HTMLDivElement>(null);
  const picks = ['e01', 'e48', 'e72', 'e79']
    .map((id) => products.find((p) => p.id === id))
    .filter((p) => p !== undefined) as typeof products;

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const scrollRaf = useRef(0);

  const syncRailState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft <= 4);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
  }, []);

  useEffect(() => {
    syncRailState();
  }, [syncRailState]);

  const onRailScroll = () => {
    if (scrollRaf.current) return;
    scrollRaf.current = window.requestAnimationFrame(() => {
      scrollRaf.current = 0;
      syncRailState();
    });
  };

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({
      left: direction * Math.max(240, rail.clientWidth * 0.85),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const onRailKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    scrollRail(e.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <section ref={ref} className="relative overflow-hidden border-t hairline bg-ink-900/40" aria-label="Interactive product showcase">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent" aria-hidden />
      <div className="shell py-24 md:py-32">
        <p className="eyebrow" data-reveal>Showcase · one from every family · 03</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display-section max-w-2xl text-balance" data-reveal>Four fasteners. <span className="serif-accent brass-text">The whole system.</span></h2>
          <Link to="/products" className="btn-ghost" data-reveal>Open catalog →</Link>
        </div>
        <p className="mt-4 max-w-2xl text-[15px] text-muted" data-reveal>
          A socket screw for precision assemblies, a larger SHCS for frames, a matching hex nut and a
          low-profile ultraflat head. Every card opens the full spec table, three technical views and an
          interactive per-SKU model.
        </p>
        <div
          ref={railRef}
          tabIndex={0}
          role="region"
          aria-label="Showcase products rail — use arrow keys or the buttons to scroll"
          onScroll={onRailScroll}
          onKeyDown={onRailKeyDown}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto rounded-xl pb-4 no-scrollbar focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass md:grid md:grid-cols-2 md:overflow-visible xl:grid-cols-4"
          data-reveal
        >
          {picks.map((p) => (
            <div key={p.id} className="w-[82%] shrink-0 snap-center md:w-auto">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 md:hidden">
          <p className="text-[12px] tracking-[0.2em] text-muted-dim">SWIPE OR USE ARROWS</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              disabled={atStart}
              className="grid min-h-[48px] min-w-[48px] place-items-center rounded-full border border-brass/40 bg-brass/10 text-lg text-brass-light transition hover:border-brass hover:bg-brass/20 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:pointer-events-none disabled:opacity-40"
              aria-label="Previous products"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              disabled={atEnd}
              className="grid min-h-[48px] min-w-[48px] place-items-center rounded-full border border-brass/40 bg-brass/10 text-lg text-brass-light transition hover:border-brass hover:bg-brass/20 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:pointer-events-none disabled:opacity-40"
              aria-label="Next products"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
