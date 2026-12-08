import { useEffect, useRef, useState } from 'react';
import { QuoteRequestModal } from '../sections/QuoteRequestModal';
import { Link } from 'react-router-dom';
import { DEFAULT_MATERIAL_NAME, type Product } from '../../data/products';
import { formatINR } from '../../lib/utils';
import { ProductRender } from './ProductRender';
import { useCart } from '../../hooks/useCart';
import { overviewImage } from '../../data/productMedia';

const STOCK_LABEL: Record<Product['stockStatus'], string> = {
  'in-stock': 'In stock',
  'low-stock': 'Low stock',
  'made-to-order': 'Made to order',
  'quote-only': 'Quote only',
};

const STOCK_STYLE: Record<Product['stockStatus'], string> = {
  'in-stock': 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
  'low-stock': 'border-amber-400/30 bg-amber-400/10 text-amber-200',
  'made-to-order': 'border-brass/30 bg-brass/10 text-brass-light',
  'quote-only': 'border-white/15 bg-white/5 text-muted',
};

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const addedTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (addedTimer.current) window.clearTimeout(addedTimer.current);
    },
    [],
  );

  const onAdd = () => {
    const grade = product.grade === '—' ? 'Standard' : product.grade;
    const size = product.availableSizes[0] ?? 'Standard';
    cart.add(product.id, `${DEFAULT_MATERIAL_NAME} · ${grade} · ${size}`, product.moq);
    setAdded(true);
    if (addedTimer.current) window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      <article className="card card-hover-lift group flex flex-col overflow-hidden" aria-label={product.name}>
        {/* Wishlist is a sibling of the link, not nested inside it:
            interactive-in-interactive breaks keyboard/AT activation. */}
        <div className="img-zoom relative block overflow-hidden">
          <Link to={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
            <ProductRender renderKey={overviewImage(product)} name={product.name} />
          </Link>
          <button
            type="button"
            aria-label={wish ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wish}
            onClick={() => setWish((w) => !w)}
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-black/50 text-[16px] backdrop-blur transition-all hover:scale-110 hover:border-brass/60"
          >
            <span aria-hidden="true" className={wish ? 'text-brass' : 'text-silver'}>{wish ? '★' : '☆'}</span>
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass/90">{product.fastenerType} · {product.diameter}</p>
          <Link to={`/products/${product.slug}`} className="inline-flex min-h-[44px] items-center break-words font-display text-[19px] font-semibold leading-snug hover:text-brass-light hover:underline hover:decoration-brass/60 hover:underline-offset-4">
            {product.name}
          </Link>
          <p className="text-[12px] tracking-[0.14em] text-muted-dim">SKU {product.sku}</p>
          <p className="text-[13px] text-muted">
            Sizes: {product.availableSizes.length > 0 ? `${product.availableSizes.slice(0, 3).join(' · ')}${product.availableSizes.length > 3 ? ' +' : ''}` : 'See details'}
          </p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
            <div className="min-w-0">
              <p className="font-display text-[17px] font-bold">{formatINR(product.price, product.currency)} <span className="text-[12px] font-medium text-muted">each</span></p>
              <p className="text-[12px] text-muted">Min {product.moq} pcs · {product.material} · {product.grade}</p>
            </div>
            <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${STOCK_STYLE[product.stockStatus]}`}>{STOCK_LABEL[product.stockStatus]}</span>
          </div>
          <div className="mt-2 flex items-stretch gap-2">
            {product.price !== null ? (
              <button
                type="button"
                className="btn-primary min-h-[48px] flex-1 !px-3 !py-2.5 !text-[12px]"
                onClick={onAdd}
                aria-label={`Add ${product.moq} pcs of ${product.name} to cart`}
              >
                {added ? '✓ Added' : `Add ${product.moq} pcs`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsQuoteModalOpen(true)}
                className="btn-primary inline-flex min-h-[48px] flex-1 items-center justify-center !px-3 !py-2.5 !text-[12px]"
              >
                Get quote
              </button>
            )}
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-brass/40 bg-brass/10 px-3 text-[12px] font-semibold text-brass-light transition-colors hover:bg-brass hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              aria-label={`View details for ${product.name}`}
            >
              <span className="hidden sm:inline">Details</span>
              <span aria-hidden className="text-base leading-none">→</span>
            </Link>
          </div>
        </div>
      </article>
      <QuoteRequestModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialProductId={product.id}
        initialQuantity={product.moq}
      />
    </>
  );
}
