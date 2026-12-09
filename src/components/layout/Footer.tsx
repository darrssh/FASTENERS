import { QuoteRequestModal } from '../sections/QuoteRequestModal';
import { BusinessEnquiryModal } from '../sections/BusinessEnquiryModal';
import { Link } from 'react-router-dom';
import { brand, contactHref } from '../../data/brand';
import { useCatalog } from '../../hooks/useCatalog';
import { assetUrl } from '../../lib/utils';
import { useState } from 'react';

export function Footer() {
  const { categories, products } = useCatalog();
  const email = contactHref('email');
  const phone = contactHref('phone');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  return (
    <footer className="footer-enter relative overflow-hidden border-t hairline bg-ink-900" aria-label="Footer">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent" aria-hidden />
      <div className="shell grid gap-10 py-14 md:grid-cols-4">
        <div>
          <img
            src={assetUrl('/brand/weltoq-lockup.webp')}
            alt="WELTOQ — precision fasteners"
            width={900}
            height={164}
            loading="lazy"
            decoding="async"
            className="h-auto w-[240px] max-w-full"
          />
          <p className="mt-4 max-w-xs text-[14px] text-muted">
            A focused range of {products.length} precision fasteners for industrial and compact assemblies.
          </p>
          <address className="mt-4 space-y-1 text-[14px] text-muted not-italic">
            <p>Email: {email ? <a className="text-paper underline decoration-brass/60 underline-offset-4 hover:text-brass-light" href={email}>{brand.supportEmail}</a> : <span className="text-muted-dim">__</span>}</p>
            <p>Phone: {phone ? <a className="text-paper underline decoration-brass/60 underline-offset-4 hover:text-brass-light" href={phone}>{brand.phone}</a> : <span className="text-muted-dim">__</span>}</p>
            <p>Address: {brand.address || <span className="text-muted-dim">__</span>}</p>
          </address>
          <button
            type="button"
            onClick={() => {
              const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
            }}
            className="btn-ghost mt-5 min-h-[44px] !px-4 !py-2.5 !text-[12px]"
          >
            ↑ Back to top
          </button>
        </div>
        <nav aria-label="Products">
          <h2 className="eyebrow mb-4">Products</h2>
          <ul className="space-y-2.5 text-[14px]">
            {categories.slice(0, 7).map((c) => (
              <li key={c.id}><Link className="inline-flex min-h-[44px] min-w-[44px] items-center text-muted transition-colors hover:text-brass-light" to={`/products?category=${c.id}`}>{c.name}</Link></li>
            ))}
            <li><Link className="inline-flex min-h-[44px] min-w-[44px] items-center text-brass-light underline underline-offset-4" to="/products">View all →</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="eyebrow mb-4">Company</h2>
          <ul className="space-y-2.5 text-[14px]">
            {[['About Us', '/about'], ['Industries', '/industries'], ['Request a Quote', '#'], ['Business Enquiry', '/contact'], ['Cart', '/cart'], ['Admin', '/admin']].map(([l, to]) => (
              <li key={to}>
                {l === 'Request a Quote' ? (
                  <button
                    onClick={() => setIsQuoteModalOpen(true)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-muted transition-colors hover:text-brass-light"
                  >
                    Request a quote
                  </button>
                ) : l === 'Business Enquiry' ? (
                  <button
                    onClick={() => setIsEnquiryModalOpen(true)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-muted transition-colors hover:text-brass-light"
                  >
                    Business Enquiry
                  </button>
                ) : (
                  <Link className="inline-flex min-h-[44px] min-w-[44px] items-center text-muted transition-colors hover:text-brass-light" to={to}>{l}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="eyebrow mb-4">Legal · Placeholders</h2>
          <ul className="space-y-2.5 text-[14px]">
            {[['Privacy Policy', '/legal/privacy'], ['Terms & Conditions', '/legal/terms'], ['Shipping Policy', '/legal/shipping'], ['Returns & Refunds', '/legal/returns']].map(([l, to]) => (
              <li key={to}><Link className="inline-flex min-h-[44px] min-w-[44px] items-center text-muted transition-colors hover:text-brass-light" to={to}>{l}</Link></li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl border border-brass/20 bg-brass/[0.06] p-3 text-[12px] leading-relaxed text-muted">
            Orders, quote requests and business enquiries are stored in our backend and sent to our team. Payment is cash on delivery only.
          </p>
        </nav>
      </div>
      <div className="shell pb-6" aria-hidden>
        <p className="text-stroke select-none text-center font-display text-[clamp(48px,10vw,150px)] font-bold uppercase leading-none opacity-40">
          WELTOQ
        </p>
      </div>
      <div className="border-t hairline">
        <div className="shell flex flex-col gap-2 py-5 text-[12px] text-muted-dim md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {brand.brandName}. All rights reserved.</p>
          <p>Currency: {brand.currency} · COD-only ordering via custom backend</p>
        </div>
        <QuoteRequestModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
        <BusinessEnquiryModal isOpen={isEnquiryModalOpen} onClose={() => setIsEnquiryModalOpen(false)} />
      </div>
    </footer>
  );
}
