/**
 * Storefront quantity policy — shared by the cart store and the editable
 * quantity control so both enforce exactly the same range.
 *
 * Range: 100 → 1,00,000 pieces, in 100-piece steps.
 */
export const MIN_QTY = 100;
export const MAX_QTY = 100_000;
export const QTY_STEP = 100;

/** Snap a requested quantity to the legal grid (step multiple) and clamp it. */
export function clampQuantity(
  value: number,
  min = MIN_QTY,
  max = MAX_QTY,
  step = QTY_STEP,
): number {
  const safe = Number.isFinite(value) ? value : min;
  const snapped = step > 1 ? Math.round(safe / step) * step : Math.round(safe);
  return Math.min(max, Math.max(min, snapped));
}
