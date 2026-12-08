import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '../../lib/utils';
import { MAX_QTY, MIN_QTY, QTY_STEP, clampQuantity } from '../../lib/quantity';

export { MAX_QTY, MIN_QTY, QTY_STEP, clampQuantity };

type Props = {
  value: number;
  onChange: (next: number) => void;
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  /** Compact layout used inside cart rows. */
  compact?: boolean;
};

/**
 * Editable quantity control used on the product page and in the cart.
 * The buyer can type freely; the value is clamped/snapped on blur or Enter,
 * and the ± buttons step by 100. aria-live reports the committed value.
 */
export function QuantityInput({
  value,
  onChange,
  label = 'Quantity',
  min = MIN_QTY,
  max = MAX_QTY,
  step = QTY_STEP,
  disabled = false,
  className,
  compact = false,
}: Props) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const focused = useRef(false);

  useEffect(() => {
    if (!focused.current) setDraft(String(value));
  }, [value]);

  const commit = () => {
    const next = clampQuantity(Number(draft), min, max, step);
    setDraft(String(next));
    onChange(next);
  };

  const nudge = (direction: -1 | 1) => {
    const next = clampQuantity(value + direction * step, min, max, step);
    setDraft(String(next));
    onChange(next);
  };

  const maxLabel = max.toLocaleString('en-IN');
  const hint = `Min ${min} · Max ${maxLabel} · step ${step}`;
  const button = compact
    ? 'grid min-h-[44px] min-w-[44px] place-items-center rounded-md border hairline px-3 text-lg disabled:opacity-40'
    : 'btn-ghost !px-4 !py-3 text-lg disabled:opacity-40';

  return (
    <div className={cx('flex min-w-0 flex-col gap-1.5', className)}>
      {!compact && (
        <label htmlFor={id} className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          {label} <span className="normal-case tracking-normal text-muted-dim">· {hint}</span>
        </label>
      )}
      <div className="flex items-stretch gap-2">
        <button
          type="button"
          onClick={() => nudge(-1)}
          disabled={disabled || value <= min}
          className={button}
          aria-label={`Decrease by ${step}`}
        >
          −
        </button>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          value={draft}
          disabled={disabled}
          onChange={(e) => setDraft(e.target.value.replace(/[^\d]/g, ''))}
          onFocus={() => { focused.current = true; }}
          onBlur={() => { focused.current = false; commit(); }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              commit();
              (e.target as HTMLInputElement).blur();
            }
          }}
          className={cx(
            'min-w-0 flex-1 rounded-lg border hairline bg-ink-900 px-3 py-2.5 text-center text-base font-semibold text-paper focus:border-accent',
            compact ? 'w-20 flex-none' : 'px-4 py-3',
          )}
          aria-label={label}
          aria-describedby={`${id}-hint`}
        />
        <button
          type="button"
          onClick={() => nudge(1)}
          disabled={disabled || value >= max}
          className={button}
          aria-label={`Increase by ${step}`}
        >
          +
        </button>
      </div>
      <p id={`${id}-hint`} className={cx('text-[11px] text-muted-dim', compact && 'sr-only')}>
        {hint}
      </p>
      <span className="sr-only" aria-live="polite">{value} pieces</span>
    </div>
  );
}
