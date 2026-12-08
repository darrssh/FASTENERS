import { useState, useEffect, useMemo, useRef, useId } from 'react';
import { Modal } from '../ui/Modal';
import { Input, Textarea, Select } from '../ui/Input';
import { useCatalog } from '../../hooks/useCatalog';
import { submitQuote, type QuoteRequestRecord } from '../../lib/api';

type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FORM = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  category: '',
  product: '',
  material: '',
  diameter: '',
  length: '',
  quantity: '',
  deliveryDate: '',
  deliveryLocation: '',
  requirements: '',
};

interface QuoteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProductId?: string;
  initialQuantity?: number;
}

export function QuoteRequestModal({ isOpen, onClose, initialProductId, initialQuantity }: QuoteRequestModalProps) {
  const { categories, categoryGroups, products } = useCatalog();
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [quote, setQuote] = useState<QuoteRequestRecord | null>(null);
  const [serverError, setServerError] = useState('');
  const fileInputId = useId();

  // Prefill/reset when the modal opens (not on every products refetch).
  const wasOpen = useRef(false);
  useEffect(() => {
    const justOpened = isOpen && !wasOpen.current;
    wasOpen.current = isOpen;
    if (!justOpened) return;
    const preselected = initialProductId ? products.find((p) => p.id === initialProductId) : undefined;
    setForm({
      ...EMPTY_FORM,
      product: preselected?.id ?? '',
      category: preselected?.category ?? '',
      quantity: initialQuantity && initialQuantity > 0 ? `${initialQuantity} pcs` : '',
    });
    setFile(null);
    setErrors({});
    setStatus('idle');
    setQuote(null);
    setServerError('');
  }, [isOpen, initialProductId, initialQuantity, products]);

  // If products load after the modal opens, fill the preselected product once.
  useEffect(() => {
    if (!isOpen || !initialProductId) return;
    const preselected = products.find((p) => p.id === initialProductId);
    if (!preselected) return;
    setForm((f) => {
      if (f.product === preselected.id) return f;
      if (f.product) return f; // user already chose something
      return { ...f, product: preselected.id, category: f.category || preselected.category };
    });
  }, [isOpen, initialProductId, products]);

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const summary = useMemo(() => {
    const p = products.find((x) => x.id === form.product);
    return p ? `${p.name} (${p.sku})` : form.product || '—';
  }, [form.product, products]);

  function validate(): Errors {
    const e: Errors = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!EMAIL_RE.test(form.email.trim())) e.email = 'Enter a valid email address.';
    if (!form.quantity.trim()) e.quantity = 'Quantity is required.';
    else if (!/^\d+/.test(form.quantity.trim())) e.quantity = 'Quantity should start with a number (e.g. "500 pcs").';
    if (!form.product && !form.category) e.product = 'Choose a product or a category.';
    if (file) {
      const ok =
        ['application/pdf', 'image/png', 'image/jpeg', 'application/step', 'model/step'].some((t) => file.type === t) ||
        /\.(pdf|png|jpe?g|step|stp|dxf)$/i.test(file.name);
      if (!ok) e.file = 'Allowed: PDF, PNG, JPG, STEP, DXF.';
      if (file.size > 10 * 1024 * 1024) e.file = 'Max file size is 10 MB.';
    }
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setServerError('');
    if (Object.keys(e).length > 0) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const created = await submitQuote(form, file);
      setQuote(created);
      setStatus('idle');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not send the quote request. Please try again.');
      setStatus('error');
    }
  }

  function handleClose() {
    setQuote(null);
    setForm({ ...EMPTY_FORM });
    setFile(null);
    setErrors({});
    setStatus('idle');
    setServerError('');
    onClose();
  }

  function startAnother() {
    setQuote(null);
    setForm({ ...EMPTY_FORM });
    setFile(null);
    setErrors({});
    setStatus('idle');
    setServerError('');
  }

  if (!isOpen) return null;

  const today = new Date().toISOString().slice(0, 10);
  const hasErrors = Object.keys(errors).length > 0;

  if (quote) {
    return (
      <Modal onClose={handleClose} title="Quote request received" panelClassName="max-w-2xl">
        <div className="space-y-4">
          <p className="text-[15px] text-muted">Thanks — we have your requirements.</p>
          <div className="rounded-lg border hairline bg-ink-800 p-4 text-[14px]">
            <p><strong>Reference:</strong> {quote.quoteNumber}</p>
            <p className="mt-1"><strong>Product:</strong> {summary}</p>
            <p><strong>Quantity:</strong> {quote.quantity}</p>
            <p><strong>Delivery:</strong> {quote.deliveryLocation || '—'}{quote.deliveryDate ? ` · by ${quote.deliveryDate}` : ''}</p>
            <p className="mt-2 text-muted">Your request is now visible to our team. We will contact you at {quote.email} with a quotation.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={startAnother}>Start another request</button>
            <button type="button" className="btn-ghost" onClick={handleClose}>Close</button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal onClose={handleClose} title="Request a quote" panelClassName="max-w-3xl">
      <form onSubmit={submit} className="grid gap-5" noValidate>
        <p className="text-[14px] text-muted">
          Structured quote intake for bulk and custom requirements. Required fields marked *. Every catalogue part
          is Standard Material (STD); tell us which grade the joint needs and we confirm the exact specification before supply.
        </p>

        <div className="grid min-w-0 gap-5 md:grid-cols-2 [&>div]:min-w-0 [&>label]:min-w-0">
          <Input label="Full name" name="fullName" required value={form.fullName} onChange={(e) => set('fullName')(e.target.value)} error={errors.fullName} autoComplete="name" />
          <Input label="Company name" name="company" value={form.company} onChange={(e) => set('company')(e.target.value)} autoComplete="organization" />
          <Input label="Email" name="email" type="email" required value={form.email} onChange={(e) => set('email')(e.target.value)} error={errors.email} autoComplete="email" />
          <Input label="Phone" name="phone" type="tel" value={form.phone} onChange={(e) => set('phone')(e.target.value)} autoComplete="tel" />
          <Input label="Country" name="country" value={form.country} onChange={(e) => set('country')(e.target.value)} autoComplete="country-name" />
          <Select label="Product category" name="category" value={form.category} onChange={set('category')}>
            <option value="">Select…</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.group} — {c.name}</option>)}
          </Select>
          <Select label="Product name" name="product" value={form.product} onChange={set('product')}>
            <option value="">Select…</option>
            {categoryGroups.map((group) => (
              <optgroup key={group} label={group}>
                {products
                  .filter((p) => categories.find((c) => c.id === p.category)?.group === group)
                  .map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </optgroup>
            ))}
            {products.some((p) => !categories.some((c) => c.id === p.category)) && (
              <optgroup label="Other">
                {products
                  .filter((p) => !categories.some((c) => c.id === p.category))
                  .map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </optgroup>
            )}
          </Select>
          {errors.product && <p role="alert" className="text-[13px] text-red-400 md:col-span-2">{errors.product}</p>}
          <Input label="Grade (Standard material is the default)" name="material" placeholder="e.g. A2, A4, A4-80, AISI 302" value={form.material} onChange={(e) => set('material')(e.target.value)} />
          <Input label="Diameter" name="diameter" placeholder="e.g. M4 (range M2–M8)" value={form.diameter} onChange={(e) => set('diameter')(e.target.value)} />
          <Input label="Length" name="length" placeholder="e.g. 25 mm" value={form.length} onChange={(e) => set('length')(e.target.value)} />
          <Input label="Quantity" name="quantity" required placeholder="e.g. 2000 pcs" value={form.quantity} onChange={(e) => set('quantity')(e.target.value)} error={errors.quantity} />
          <Input label="Required delivery date" name="deliveryDate" type="date" min={today} value={form.deliveryDate} onChange={(e) => set('deliveryDate')(e.target.value)} />
          <Input label="Delivery location" name="deliveryLocation" placeholder="City, State / PIN" value={form.deliveryLocation} onChange={(e) => set('deliveryLocation')(e.target.value)} />
        </div>

        <Textarea label="Additional requirements" name="requirements" placeholder="Standards, packaging, inspection needs…" value={form.requirements} onChange={(e) => set('requirements')(e.target.value)} />

        <div className="min-w-0">
          <label htmlFor={fileInputId} className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Technical drawing / spec (PDF, PNG, JPG, STEP, DXF · ≤10 MB)</label>
          <input
            id={fileInputId}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.step,.stp,.dxf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="mt-2 block w-full max-w-full text-base text-muted file:mr-4 file:rounded-lg file:border-0 file:bg-accent file:px-4 file:py-2.5 file:font-semibold file:text-white"
          />
          {file && <p className="mt-1 text-[13px] text-muted">Selected: {file.name} ({(file.size / 1024).toFixed(0)} KB) — it will be attached to your request.</p>}
          {errors.file && <p role="alert" className="mt-1 text-[13px] text-red-400">{errors.file}</p>}
        </div>

        {hasErrors && status === 'error' && (
          <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-[14px] text-red-300">
            Please fix the highlighted fields and resubmit.
          </p>
        )}
        {serverError && <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-[14px] text-red-300">{serverError}</p>}

        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
          {status === 'sending' ? 'Sending request…' : 'Submit quote request'}
        </button>
        <p className="text-[12px] leading-relaxed text-muted-dim">
          Your details are stored in our quote system to prepare a quotation. Review the privacy policy before submitting.
        </p>
      </form>
    </Modal>
  );
}
