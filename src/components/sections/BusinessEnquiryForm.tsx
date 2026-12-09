import { useId, useState } from 'react';
import { Input, Select, Textarea } from '../ui/Input';
import { submitEnquiry, type EnquiryRecord } from '../../lib/api';
import { brand, contactHref } from '../../data/brand';
import { cx } from '../../lib/utils';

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
type Variant = 'page' | 'section' | 'modal';

/**
 * One enquiry form for the Contact page, the home-page B2B section and the
 * footer modal. `useId()` prefixes every field id so the inline section and
 * the modal can be mounted at the same time without duplicate DOM ids.
 */
export function BusinessEnquiryForm({ variant = 'page' }: { variant?: Variant }) {
  const uid = useId();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState<EnquiryRecord | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const compact = variant !== 'page';
  const fieldId = (name: string) => `${uid}-${name}`;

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
      const email = contactHref('email');
      setError(
        `${message} If the backend is offline, email us directly${email ? ` at ${brand.supportEmail}` : ' via the quote form'}.`,
      );
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div
        role="status"
        className={cx(
          'text-center',
          variant === 'page' && 'card p-8',
          variant === 'section' && 'rounded-[20px] border border-brass/25 bg-ink-900/85 p-8 shadow-premium backdrop-blur-sm',
          variant === 'modal' && 'py-2',
        )}
      >
        <div className="flex justify-center">
          <p className="eyebrow">Enquiry received · {sent.enquiryNumber}</p>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold">Thanks, {sent.contactName.split(' ')[0] || 'there'}.</h3>
        <p className="mt-2 text-[14px] text-muted">
          Your enquiry for <strong className="text-paper">{sent.company}</strong> is in our admin inbox.
          We will reply to <span className="break-all text-paper">{sent.email}</span> — reference{' '}
          <strong className="text-paper">{sent.enquiryNumber}</strong>.
        </p>
        <button type="button" className="btn-ghost mt-5" onClick={() => setSent(null)}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className={cx(
        'grid',
        variant === 'modal' ? 'gap-4' : 'gap-5',
        variant === 'page' && 'card p-6',
        variant === 'section' && 'relative overflow-hidden rounded-[20px] border border-brass/25 bg-ink-900/85 p-6 shadow-premium backdrop-blur-sm sm:p-8',
      )}
    >
      {variant === 'section' && (
        <>
          <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/70 to-transparent" aria-hidden />
          <span className="pointer-events-none absolute right-0 top-0 h-20 w-20 border-b border-l border-brass/20" aria-hidden />
        </>
      )}

      {variant !== 'modal' && (
        <div className="relative flex items-start justify-between gap-4 border-b hairline pb-4">
          <div className="min-w-0">
            <p className="eyebrow">{variant === 'section' ? 'Enquiry form · B2B' : 'Business enquiry'}</p>
            <h3 className="mt-1 font-display text-2xl font-bold">Tell us about your requirement.</h3>
            {variant === 'section' && (
              <p className="mt-1 text-[13px] text-muted">A real person from our team replies — no mailing list.</p>
            )}
          </div>
          {variant === 'section' && (
            <span className="hidden shrink-0 rounded-full border border-brass/35 bg-brass/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-brass-light sm:inline-block">
              ENQ
            </span>
          )}
        </div>
      )}

      <div className={cx('grid gap-4', variant !== 'modal' && 'sm:grid-cols-2')}>
        <Input id={fieldId('contactName')} label="Your name" name="contactName" required autoComplete="name" value={form.contactName} onChange={(e) => set('contactName', e.target.value)} />
        <Input id={fieldId('company')} label="Company" name="company" required autoComplete="organization" value={form.company} onChange={(e) => set('company', e.target.value)} />
        <Input id={fieldId('email')} label="Work email" name="email" type="email" required autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
        <Input id={fieldId('phone')} label="Phone (optional)" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
        {!compact && (
          <>
            <Input id={fieldId('website')} label="Website (optional)" name="website" placeholder="company.com" value={form.website} onChange={(e) => set('website', e.target.value)} />
            <Input id={fieldId('country')} label="Country" name="country" autoComplete="country-name" value={form.country} onChange={(e) => set('country', e.target.value)} />
            <Select id={fieldId('industry')} label="Industry" name="industry" value={form.industry} onChange={(v) => set('industry', v)}>
              {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
            </Select>
          </>
        )}
        <div className={cx(variant === 'section' && 'sm:col-span-2')}>
          <Select id={fieldId('annualVolume')} label="Annual volume" name="annualVolume" value={form.annualVolume} onChange={(v) => set('annualVolume', v)}>
            {VOLUMES.map((v) => <option key={v} value={v}>{v}</option>)}
          </Select>
        </div>
      </div>

      {!compact && (
        <Input
          id={fieldId('productInterest')}
          label="Product interest (optional)"
          name="productInterest"
          placeholder="e.g. M4 CSK screws, M6 nyloc nuts, quarter-turn fasteners"
          value={form.productInterest}
          onChange={(e) => set('productInterest', e.target.value)}
        />
      )}

      <Textarea
        id={fieldId('message')}
        label="Requirement"
        name="message"
        required
        rows={compact ? 4 : 6}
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
        <button
          type="submit"
          aria-busy={busy}
          className={cx(
            'btn-primary btn-enquiry w-full min-h-[48px] shrink-0 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto',
            variant === 'page' ? 'sm:min-w-[220px]' : 'sm:min-w-[200px]',
          )}
          disabled={busy}
        >
          {busy ? 'Sending enquiry…' : 'Send business enquiry →'}
        </button>
        <p className="min-w-0 text-[12px] leading-relaxed text-muted">Stored securely in the WELTOQ admin inbox. No payment is taken here.</p>
      </div>
    </form>
  );
}
