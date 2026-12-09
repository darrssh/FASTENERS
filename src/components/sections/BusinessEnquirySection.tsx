import { Link } from 'react-router-dom';
import { useReveal } from '../../hooks/useScrollProgress';
import { BusinessEnquiryForm } from './BusinessEnquiryForm';

const BENEFITS = [
  ['01', 'Annual volume planning', 'Share your forecast and run rates; we map the right SKUs and grades to your build.'],
  ['02', 'Drawing-led custom parts', 'Send a drawing, sample or spec. Material, grade and tolerances are confirmed before anything is quoted.'],
  ['03', 'Delivery planning', 'Tell us your target dates and locations — stocked lines ship on COD, bulk lines are scheduled.'],
] as const;

/**
 * Closing B2B band (§23): sits after the final CTA as a technical "dossier"
 * rather than another generic card grid — blueprint grid, corner registration
 * marks and a numbered brief on the left, a live enquiry form on the right.
 */
export function BusinessEnquirySection() {
  const ref = useReveal<HTMLElement>(true);

  return (
    <section
      id="business-enquiry"
      ref={ref}
      aria-label="Business enquiry"
      className="relative scroll-mt-24 overflow-x-clip border-t hairline bg-ink-950"
    >
      <div className="pointer-events-none absolute inset-0 hero-blueprint opacity-[0.16]" aria-hidden />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-[460px] w-[460px] rounded-full bg-brass/[0.07] blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute right-0 top-0 select-none font-display text-[20vw] font-bold leading-none text-white/[0.02]" aria-hidden>
        B2B
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent" aria-hidden />

      <div className="shell relative grid gap-12 py-24 md:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow" data-reveal>Business enquiry</p>
          <h2 className="display-section mt-3 text-balance" data-reveal>
            Your volume. <span className="serif-accent brass-text">Our supply.</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted" data-reveal>
            For OEMs, distributors and procurement teams buying beyond the catalogue. Tell us what you
            build, how much you run and when you need it — we come back with a supply plan, not a sales pitch.
          </p>

          <ol className="mt-8 border-t hairline" data-reveal>
            {BENEFITS.map(([n, title, detail]) => (
              <li key={n} className="flex gap-4 border-b hairline py-4">
                <span className="mt-0.5 font-display text-[12px] font-bold tracking-[0.2em] text-brass">{n}</span>
                <div>
                  <p className="font-display text-[16px] font-bold">{title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-[13px] text-muted" data-reveal>
            Already know the part?{' '}
            <Link to="/contact" className="underline decoration-brass/60 underline-offset-4 transition-colors hover:text-brass-light">
              Use the contact page for the full form
            </Link>{' '}
            or ask for a line-item quote from the header.
          </p>
        </div>

        <div className="relative min-w-0" data-reveal>
          <span className="pointer-events-none absolute -left-2 -top-2 h-7 w-7 border-l border-t border-brass/50" aria-hidden />
          <span className="pointer-events-none absolute -bottom-2 -right-2 h-7 w-7 border-b border-r border-brass/50" aria-hidden />
          <BusinessEnquiryForm variant="section" />
        </div>
      </div>
    </section>
  );
}
