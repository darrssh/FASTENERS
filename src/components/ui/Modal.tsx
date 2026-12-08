import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { lockBodyScroll, unlockBodyScroll } from '../../lib/utils';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { NutBoltLoader } from './NutBoltLoader';

export function Modal({
  onClose,
  children,
  title,
  panelClassName,
}: {
  onClose: () => void;
  children: ReactNode;
  title: string;
  panelClassName?: string;
}) {
  const dialogRef = useDialogFocus<HTMLDivElement>(true);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', fn);
    lockBodyScroll();
    return () => {
      window.removeEventListener('keydown', fn);
      unlockBodyScroll();
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div aria-hidden onClick={onClose} className="absolute inset-0 cursor-default bg-black/80" />
      <div
        className={[
          'relative max-h-[85svh] w-full overflow-auto overscroll-contain rounded-2xl border border-brass/20 bg-ink-900 p-5 shadow-premium sm:p-6',
          panelClassName ?? 'max-w-lg',
        ].join(' ')}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="min-w-0 break-words text-xl font-semibold">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="grid min-h-[44px] min-w-[44px] shrink-0 place-items-center rounded-md border hairline bg-white/[0.03] px-3 text-sm text-muted hover:text-paper"
            autoFocus
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Loader({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="py-8">
      <NutBoltLoader variant="inline" label={label} />
    </div>
  );
}
