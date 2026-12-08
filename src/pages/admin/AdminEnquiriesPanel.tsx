import { useCallback, useEffect, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Input';
import { useAuth } from '../../hooks/useAuth';
import {
  adminListEnquiries,
  adminMarkEnquiryRead,
  adminUpdateEnquiry,
  type EnquiryRecord,
} from '../../lib/api';

const STATUSES: EnquiryRecord['status'][] = ['new', 'contacted', 'quoted', 'closed'];

export function AdminEnquiriesPanel({ onChanged }: { onChanged: () => void }) {
  const auth = useAuth();
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setEnquiries(await adminListEnquiries());
    } catch (err) {
      if ((err as { status?: number }).status === 401) auth.logout();
      else setError(err instanceof Error ? err.message : 'Failed to load business enquiries');
    } finally {
      setLoading(false);
    }
  }, [auth]);

  useEffect(() => {
    void load();
  }, [load]);

  const updateStatus = async (id: number, status: EnquiryRecord['status']) => {
    try {
      await adminUpdateEnquiry(id, status);
      await load();
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update business enquiry');
    }
  };

  const markRead = async (id: number) => {
    try {
      await adminMarkEnquiryRead(id);
      await load();
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mark enquiry as read');
    }
  };

  const unread = enquiries.filter((e) => !e.isRead).length;

  return (
    <section className="min-w-0" aria-label="Business enquiries">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">Business enquiries</h2>
          <p className="mt-1 text-[13px] text-muted">
            {enquiries.length} total · <span className={unread ? 'text-brass' : ''}>{unread} new</span>
          </p>
        </div>
        <Button variant="ghost" onClick={() => void load()} className="min-h-[44px] !px-4 !py-2 !text-[12px]">Refresh</Button>
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-[13px] text-red-300">{error}</p>}
      {loading && <p className="mt-6 text-[13px] text-muted">Loading business enquiries…</p>}
      {!loading && enquiries.length === 0 && (
        <p className="card-premium mt-6 p-6 text-[14px] text-muted">No business enquiries yet. New B2B enquiries from the Contact page appear here immediately.</p>
      )}

      <div className="mt-6 space-y-4">
        {enquiries.map((enquiry) => (
          <article key={enquiry.id} className="card-premium overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-4 p-4 sm:p-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-[17px] font-bold">{enquiry.enquiryNumber}</p>
                  {!enquiry.isRead && <span className="rounded-full border border-brass/40 bg-brass/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brass-light">New</span>}
                  <span className="rounded-full border hairline px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted">{enquiry.status}</span>
                  {enquiry.annualVolume && <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-sky-200">{enquiry.annualVolume}</span>}
                </div>
                <p className="mt-2 break-words text-[13px] text-muted">
                  {new Date(enquiry.createdAt).toLocaleString()} · {enquiry.contactName} · {enquiry.company} · <span className="break-all">{enquiry.email}</span>
                </p>
              </div>
              <div className="min-w-0 shrink-0 text-right text-[13px]">
                <p className="font-semibold">{enquiry.industry || 'Industry not stated'}</p>
                <p className="break-words text-muted">{enquiry.country || '—'}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t hairline bg-ink-900/40 px-5 py-3">
              <Select
                label="Status"
                name={`enquiry-status-${enquiry.id}`}
                value={enquiry.status}
                onChange={(v) => void updateStatus(enquiry.id, v as EnquiryRecord['status'])}
              >
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
              {!enquiry.isRead && (
                <Button variant="ghost" onClick={() => void markRead(enquiry.id)} className="min-h-[44px] !px-4 !py-2 !text-[12px]">Mark as read</Button>
              )}
              <Button variant="ghost" onClick={() => setExpanded(expanded === enquiry.id ? null : enquiry.id)} className="min-h-[44px] !px-4 !py-2 !text-[12px]">
                {expanded === enquiry.id ? 'Hide details' : 'View details'}
              </Button>
            </div>

            {expanded === enquiry.id && (
              <div className="border-t hairline p-5 text-[13px]">
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="eyebrow">Contact</dt>
                    <dd className="mt-1 text-muted">
                      {enquiry.contactName}<br />
                      {enquiry.company}<br />
                      <span className="break-all">{enquiry.email}</span><br />
                      {enquiry.phone && <>{enquiry.phone}<br /></>}
                      {enquiry.country}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Company</dt>
                    <dd className="mt-1 break-words text-muted">
                      {enquiry.industry || '—'}<br />
                      {enquiry.annualVolume || 'Volume not stated'}<br />
                      {enquiry.website ? (
                        <a href={enquiry.website.startsWith('http') ? enquiry.website : `https://${enquiry.website}`} target="_blank" rel="noreferrer" className="underline decoration-brass/60 underline-offset-4 hover:text-brass-light">
                          {enquiry.website}
                        </a>
                      ) : 'No website'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="eyebrow">Product interest</dt>
                    <dd className="mt-1 break-words text-muted">{enquiry.productInterest || '—'}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="eyebrow">Message</dt>
                    <dd className="mt-1 whitespace-pre-wrap break-words text-muted">{enquiry.message || '—'}</dd>
                  </div>
                </dl>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
