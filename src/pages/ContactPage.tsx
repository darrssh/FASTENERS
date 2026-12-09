import { useEffect, useState } from 'react';
import { brand, contactHref } from '../data/brand';
import { setMeta } from '../lib/utils';
import { QuoteRequestModal } from '../components/sections/QuoteRequestModal';
import { BusinessEnquiryForm } from '../components/sections/BusinessEnquiryForm';

export function ContactPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  useEffect(() => {
    setMeta(
      'Contact & Business Enquiry | WELTOQ',
      'Send a B2B enquiry to the WELTOQ team — company, volume, industry and product interest. Every enquiry lands in our admin inbox.',
    );
  }, []);

  const email = contactHref('email');
  const phone = contactHref('phone');
  const wa = contactHref('whatsapp');

  return (
    <main className="studio-bg shell grid max-w-6xl gap-10 pb-20 pt-28 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="min-w-0">
        <p className="eyebrow">Contact · B2B enquiry</p>
        <h1 className="display-section mt-3">
          Talk to a <span className="serif-accent brass-text">fastener human.</span>
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
          Tell us what your business builds and the volumes you run. Every enquiry is stored in our
          admin inbox with a reference number, so the team can pick it up without a back-and-forth.
        </p>
        <address className="card mt-6 space-y-3 p-6 text-[14px] not-italic">
          <div>
            <p className="eyebrow">Business email</p>
            <p className="mt-1">
              {email ? <a className="underline" href={email}>{brand.supportEmail}</a> : <span className="text-muted-dim">__</span>}
            </p>
          </div>
          <div>
            <p className="eyebrow">Phone</p>
            <p className="mt-1">{phone ? <a className="underline" href={phone}>{brand.phone}</a> : <span className="text-muted-dim">__</span>}</p>
          </div>
          <div>
            <p className="eyebrow">Address</p>
            <p className="mt-1">{brand.address || <span className="text-muted-dim">__</span>}</p>
          </div>
          <div>
            <p className="eyebrow">Business hours</p>
            <p className="mt-1">{brand.businessHours || <span className="text-muted-dim">__</span>}</p>
          </div>
          <div>
            <p className="eyebrow">WhatsApp</p>
            <p className="mt-1">{wa ? <a className="underline" href={wa}>Chat on WhatsApp</a> : <span className="text-muted-dim">__</span>}</p>
          </div>
        </address>
        <div className="card mt-6 p-5 text-[13px] leading-relaxed text-muted">
          <p className="font-semibold text-paper">Need a price for a specific part first?</p>
          <p className="mt-1">
            Use the <button onClick={() => setIsQuoteModalOpen(true)} className="underline decoration-brass/60 underline-offset-4 hover:text-brass-light">quote form</button> for
            line-item pricing, drawings and delivery dates. This form is for company-level and bulk conversations.
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <BusinessEnquiryForm variant="page" />
      </div>
      <QuoteRequestModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </main>
  );
}
