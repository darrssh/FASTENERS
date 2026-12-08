import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Input, Select, Textarea } from '../components/ui/Input';
import { brand, contactHref } from '../data/brand';
import { setMeta } from '../lib/utils';
import { submitEnquiry, type EnquiryRecord } from '../lib/api';
import { QuoteRequestModal } from '../components/sections/QuoteRequestModal';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INDUSTRIES = [
  'Automotive',
  'Electronics & electrical',
  'Industrial machinery',
  'Aerospace & defence',
  'Energy & infrastructure',
  'Robotics & automation',
  'Medical devices',
  'Other',
];

const VOLUMES = [
  'Under 10,000 pcs / year',
  '10,000 – 50,000 pcs / year',
  '50,000 – 2,00,000 pcs / year',
  '2,00,000 – 10,00,000 pcs / year',
  'Over 10,00,000 pcs / year',
  'Not sure yet',
];

const EMPTY = {
  contactName: '',
  company: '',
  email: '',
  phone: '',
  website: '',
  industry: 'Industrial machinery',
  country: 'India',
  annualVolume: VOLUMES[1],
  productInterest: '',
  message: '',
};

type FormState = typeof EMPTY;

export function ContactPage() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState<EnquiryRecord | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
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

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.contactName.trim() || !form.company.trim() || !EMAIL_RE.test(form.email.trim()) || !form.message.trim()) {
      setError('Please complete your name, company, a valid work email, and a short requirement.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      const record = await submitEnquiry({
        contactName: form.contactName.trim(),
        company: form.company.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        website: form.website.trim(),
        industry: form.industry,
        country: form.country.trim() || 'India',
        annualVolume: form.annualVolume,
        productInterest: form.productInterest.trim(),
        message: form.message.trim(),
      });
      setSent(record);
      setForm(EMPTY);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not send the enquiry.';
      setError(
        `${message} If the backend is offline, email us directly${email ? ` at ${brand.supportEmail}` : ' via the quote form'}.`,
      );
    } finally {
      setBusy(false);
    }
  };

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
        {sent ? (
          <div className="card p-8 text-center" role="status">
            <p className="eyebrow">Enquiry received · {sent.enquiryNumber}</p>
            <h2 className="mt-2 font-display text-2xl font-bold">Thanks, {sent.contactName.split(' ')[0] || 'there'}.</h2>
            <p className="mt-2 text-[14px] text-muted">
              Your enquiry for <strong className="text-paper">{sent.company}</strong> is in our admin inbox.
              We will reply to <span className="break-all text-paper">{sent.email}</span> — reference{' '}
              <strong className="text-paper">{sent.enquiryNumber}</strong>.
            </p>
            <button className="btn-ghost mt-5" onClick={() => setSent(null)}>Send another enquiry</button>
          </div>
        ) : (
          <form className="card grid gap-5 p-6" onSubmit={submit} noValidate>
            <div>
              <p className="eyebrow">Business enquiry</p>
              <h2 className="mt-1 font-display text-2xl font-bold">Tell us about your requirement.</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Your name" name="contactName" required autoComplete="name" value={form.contactName} onChange={(e) => set('contactName', e.target.value)} />
              <Input label="Company" name="company" required autoComplete="organization" value={form.company} onChange={(e) => set('company', e.target.value)} />
              <Input label="Work email" name="email" type="email" required autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
              <Input label="Phone (optional)" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
              <Input label="Website (optional)" name="website" placeholder="company.com" value={form.website} onChange={(e) => set('website', e.target.value)} />
              <Input label="Country" name="country" autoComplete="country-name" value={form.country} onChange={(e) => set('country', e.target.value)} />
              <Select label="Industry" name="industry" value={form.industry} onChange={(v) => set('industry', v)}>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </Select>
              <Select label="Annual volume" name="annualVolume" value={form.annualVolume} onChange={(v) => set('annualVolume', v)}>
                {VOLUMES.map((v) => <option key={v} value={v}>{v}</option>)}
              </Select>
            </div>

            <Input
              label="Product interest (optional)"
              name="productInterest"
              placeholder="e.g. M4 CSK screws, M6 nyloc nuts, quarter-turn fasteners"
              value={form.productInterest}
              onChange={(e) => set('productInterest', e.target.value)}
            />
            <Textarea
              label="Requirement"
              name="message"
              required
              rows={6}
              placeholder="Sizes, standards, grades, annual volumes, target delivery, or the assembly you are building."
              value={form.message}
              onChange={(e) => set('message', e.target.value)}
            />

            {error && (
              <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-[13px] text-red-300">
                {error}
              </p>
            )}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="btn-primary min-h-[48px] sm:min-w-[220px]" disabled={busy}>
                {busy ? 'Sending enquiry…' : 'Send business enquiry →'}
              </button>
              <p className="text-[12px] text-muted">Stored securely in the WELTOQ admin inbox. No payment is taken here.</p>
            </div>
          </form>
        )}
      </div>
      <QuoteRequestModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </main>
  );
}
