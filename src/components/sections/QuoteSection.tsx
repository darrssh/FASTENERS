import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QuoteRequestModal } from './QuoteRequestModal';
import { useReveal } from '../../hooks/useScrollProgress';

export function QuoteSection() {
  const ref = useReveal<HTMLElement>(true);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  return (
    <section ref={ref} className="relative overflow-x-clip border-t hairline bg-ink-900" aria-label="Bulk orders and custom fasteners">
      <div className="pointer-events-none absolute -right-16 bottom-0 select-none font-display text-[18vw] font-bold leading-none text-white/[0.025]" aria-hidden data-parallax="30">
        QUOTE
      </div>
      <div className="shell grid gap-10 py-24 md:grid-cols-2 md:py-32">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="eyebrow" data-reveal>B2B · Bulk & custom · 08</p>
          <h2 className="display-section mt-3 text-balance" data-reveal>Beyond the catalogue? <span className="serif-accent brass-text">Tell us.</span></h2>
          <p className="mt-4 max-w-lg text-[15px] text-muted" data-reveal>
            Need a different size, volume or grade? Pick a product or describe it from scratch. Quantities,
            drawings and delivery go in one structured request — every catalogue part is Standard Material (STD)
            and we confirm the listed grade with you before supply.
          </p>
          <div className="mt-6 flex flex-wrap gap-3" data-reveal>
            <button
              type="button"
              onClick={() => setIsQuoteModalOpen(true)}
              className="btn-primary"
            >
              Request a quote
            </button>
            <Link to="/contact" className="btn-ghost">Business enquiry</Link>
          </div>
        </div>
        <ol className="relative space-y-3" data-reveal>
          <span className="absolute bottom-4 left-[37px] top-4 w-px bg-gradient-to-b from-brass via-brass/25 to-transparent" aria-hidden />
          {['Pick a catalogue SKU or describe your part', 'Add sizes, quantities and delivery date', 'Attach drawings / specs', 'Choose your listed grade — Standard material (STD)'].map((s, i) => (
            <li key={s} className="card card-hover-lift relative flex items-center gap-4 p-5">
              <span className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brass-light to-brass-dark font-display text-sm font-bold text-black">{i + 1}</span>
              <p className="text-[15px] font-medium">{s}</p>
            </li>
          ))}
        </ol>
      </div>
      <QuoteRequestModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </section>
  );
}