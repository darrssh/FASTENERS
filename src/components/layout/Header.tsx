import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import type { Product } from '../../data/products';
import { resolveMedia } from '../../lib/api';
import { useCatalog } from '../../hooks/useCatalog';
import { useCart } from '../../hooks/useCart';
import { cx, assetUrl, lockBodyScroll, unlockBodyScroll } from '../../lib/utils';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { QuoteRequestModal } from '../sections/QuoteRequestModal';

type MenuCategory = {
  id: string;
  name: string;
  group: string;
  products: Product[];
};

/** Small catalogue thumbnail with a glyph fallback for products without an image. */
function MenuThumb({ product, size = 36 }: { product: Product; size?: number }) {
  const [failed, setFailed] = useState(false);
  const src = product.images?.[0];
  const box = { width: size, height: size } as const;
  if (!src || failed) {
    return (
      <span aria-hidden style={box} className="grid shrink-0 place-items-center rounded-md border hairline bg-white/[0.04] text-[13px] text-brass/70">✦</span>
    );
  }
  return (
    <img
      src={resolveMedia(src)}
      alt=""
      loading="lazy" decoding="async"
      onError={() => setFailed(true)}
      style={box}
      className="shrink-0 rounded-md border hairline bg-white object-contain p-0.5"
    />
  );
}

export function Header({ onSearch }: { onSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Set when the menu is opened via keyboard (ArrowDown) so focus can move into it.
  const focusPanelOnOpen = useRef(false);
  const location = useLocation();
  const cart = useCart();
  const { products, categories, categoryGroups } = useCatalog();
  const navigate = useNavigate();
  const drawerRef = useDialogFocus<HTMLDivElement>(mobile);

  // Build the menu from the live catalog (static fallback or API): every product
  // appears under its category, and products with an unknown/missing category
  // are still shown under "Other" so nothing is silently dropped.
  const { menuGroups, menuCategories } = useMemo(() => {
    const byCategory = new Map<string, Product[]>();
    for (const p of products) {
      const id = p.category || 'uncategorized';
      const list = byCategory.get(id);
      if (list) list.push(p);
      else byCategory.set(id, [p]);
    }
    const known = new Set(categories.map((c) => c.id));
    const cats: MenuCategory[] = categories.map((c) => ({
      id: c.id,
      name: c.name,
      group: c.group,
      products: byCategory.get(c.id) ?? [],
    }));
    byCategory.forEach((list, id) => {
      if (!known.has(id)) {
        cats.push({
          id,
          name: id === 'uncategorized' ? 'Other products' : id,
          group: 'Other',
          products: list,
        });
      }
    });
    const extraGroups = [...new Set(cats.filter((c) => !categoryGroups.includes(c.group)).map((c) => c.group))];
    return { menuGroups: [...categoryGroups, ...extraGroups], menuCategories: cats };
  }, [products, categories, categoryGroups]);

  const featured = products.find((p) => p.featured) ?? products[0];
  const productsActive = location.pathname.startsWith('/products');

  // Mega-menu balance: the group with the most categories (Precision
  // Fasteners) anchors the wide left column; the remaining groups stack
  // full-width in the right column so single-tile groups leave no dead
  // space. An odd tile count in the lead group gets an "All …" filler
  // tile so its last row is complete instead of half-empty.
  const groupsWithCats = menuGroups
    .map((group) => ({ group, cats: menuCategories.filter((c) => c.group === group) }))
    .filter((x) => x.cats.length > 0);
  const leadGroup =
    groupsWithCats.reduce<typeof groupsWithCats[number] | null>(
      (best, cur) => (!best || cur.cats.length > best.cats.length ? cur : best),
      null,
    );
  const restGroups = leadGroup ? groupsWithCats.filter((x) => x !== leadGroup) : [];
  const leadTotal = leadGroup ? leadGroup.cats.reduce((sum, c) => sum + c.products.length, 0) : 0;

  const categoryTile = (c: MenuCategory) => (
    <Link
      key={c.id}
      to={`/products?category=${encodeURIComponent(c.id)}`}
      onClick={closeMega}
      className="group/cat flex min-w-0 items-center justify-between gap-2 rounded-xl border hairline bg-white/[0.02] px-4 py-3 transition-colors hover:border-brass/40 hover:bg-white/[0.04]"
    >
      <span className="truncate font-display text-[13px] font-semibold text-paper transition-colors group-hover/cat:text-brass-light">
        {c.name}
      </span>
      <span className="shrink-0 text-[11px] tabular-nums text-muted-dim">{c.products.length}</span>
    </Link>
  );

  // Touch laptops fire mouseenter on first tap AND click — gate hover-open
  // to fine pointers so a tap doesn't open-then-instantly-close the menu.
  const hoverOpen = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) openMega();
  };

  const openMega = (moveFocus = false) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    focusPanelOnOpen.current = moveFocus;
    setMega(true);
  };
  const scheduleCloseMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 120);
  };
  const closeMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMega(false);
  };
  const closeMobile = () => {
    setMobile(false);
  };

  // Never let the dropdown stick around: close on route change or Escape.
  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [location.pathname, location.search]);

  // Keyboard users: close the mega menu once focus leaves trigger + panel.
  useEffect(() => {
    if (!mega) return;
    const onFocus = (e: FocusEvent) => {
      const t = e.target as Node | null;
      if (!t) return;
      if (!triggerRef.current?.contains(t) && !panelRef.current?.contains(t)) setMega(false);
    };
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
  }, [mega]);

  // Move focus into the panel only when opened via keyboard intent (ArrowDown).
  // Hover/focus opens should not steal focus from the trigger.
  useEffect(() => {
    if (!mega || !focusPanelOnOpen.current) return;
    focusPanelOnOpen.current = false;
    const firstLink = panelRef.current?.querySelector<HTMLElement>('a[href]');
    firstLink?.focus();
  }, [mega]);

  useEffect(() => {
    if (!mega && !mobile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mega) {
          const active = document.activeElement as Node | null;
          const focusInMenu = !!active && (triggerRef.current?.contains(active) || panelRef.current?.contains(active));
          setMega(false);
          if (focusInMenu) triggerRef.current?.querySelector<HTMLElement>('button')?.focus();
        }
        if (mobile) closeMobile();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mega, mobile]);

  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
      // Progress is visual-only: write it straight to the DOM so a scroll
      // doesn't re-render the header (and the 89-product mega menu).
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const fn = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };
    update();
    window.addEventListener('scroll', fn, { passive: true });
    return () => {
      window.removeEventListener('scroll', fn);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Reference-counted: opening Search on top of the drawer can't unlock early.
  useEffect(() => {
    if (!mobile) return;
    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [mobile]);

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-[60] transition-all duration-300',
          scrolled || mega ? 'border-b hairline bg-ink-950/85 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.7)] backdrop-blur-md' : 'bg-transparent',
        )}
      >
        <div className="h-[2px] w-full bg-white/5" aria-hidden>
          <div ref={progressRef} className="h-full w-full origin-left bg-gradient-to-r from-brass-dark via-brass to-brass-light" style={{ transform: 'scaleX(0)' }} />
        </div>
        <div className="shell flex h-[68px] items-center justify-between gap-3 sm:gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-4">
          <Link to="/" className="flex min-h-[44px] min-w-0 shrink-0 items-center justify-self-start" aria-label="WELTOQ — precision fasteners, home">
            {/* Mobile: W mark only. Desktop (sm+): full lockup (W + wordmark) at
                the supplied proportions. Both W marks carry data-brand-mark — the
                boot loader flies the W into whichever one is actually laid out. */}
            <img
              src={assetUrl('/brand/weltoq-w.webp')}
              alt=""
              width={256}
              height={176}
              decoding="async"
              data-brand-mark
              className="h-9 w-auto shrink-0 sm:hidden"
            />
            <span
              className="relative hidden h-9 w-auto shrink-0 sm:block sm:h-10"
              style={{ aspectRatio: '2010 / 366' }}
              aria-hidden="true"
            >
              <img
                src={assetUrl('/brand/weltoq-w.webp')}
                alt=""
                width={256}
                height={176}
                decoding="async"
                data-brand-mark
                className="absolute left-0 top-0 h-full w-[26.418%]"
              />
              <img
                src={assetUrl('/brand/weltoq-word.webp')}
                alt=""
                width={1100}
                height={212}
                decoding="async"
                className="absolute left-[23.433%] top-[17.76%] h-[81.148%] w-[76.567%]"
              />
            </span>
          </Link>

          <nav className="hidden items-center gap-4 lg:flex lg:justify-self-center xl:gap-7" aria-label="Primary">
            <div ref={triggerRef} className="relative" onMouseEnter={hoverOpen} onMouseLeave={scheduleCloseMega}>
              <button
                type="button"
                className={cx(
                  'flex min-h-[44px] items-center gap-2 rounded-lg px-2 text-[13px] font-semibold uppercase tracking-[0.14em] hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass',
                  productsActive || mega ? 'text-paper' : 'text-silver',
                )}
                aria-expanded={mega}
                aria-haspopup="true"
                aria-controls="products-mega"
                onClick={() => setMega((v) => !v)}
                onFocus={hoverOpen}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
                    e.preventDefault();
                    // Hover-capable devices already open the panel on focus.
                    if (mega) panelRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
                    else openMega(true);
                  }
                }}
              >
                Products
                <span
                  aria-hidden
                  className={cx(
                    'grid h-6 w-6 place-items-center rounded-full border border-current/30 text-[10px] leading-none transition-transform duration-200',
                    mega && 'rotate-180',
                  )}
                >
                  ▾
                </span>
              </button>
            </div>
            {[
              ['Industries', '/industries'],
              ['About Us', '/about'],
              ['Contact', '/contact'],
            ].map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cx('inline-flex min-h-[44px] items-center text-[13px] font-semibold uppercase tracking-[0.14em] hover:text-paper', isActive ? 'text-paper' : 'text-silver')
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-2 lg:justify-self-end">
            <button type="button" onClick={onSearch} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border hairline bg-white/[0.02] text-silver transition-all hover:-translate-y-0.5 hover:border-brass/50 hover:text-brass-light" aria-label="Search products">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden><circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.8" /><line x1="12.5" y1="12.5" x2="16.5" y2="16.5" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <button type="button" onClick={() => navigate('/cart')} className="relative grid h-11 w-11 shrink-0 place-items-center rounded-lg border hairline bg-white/[0.02] text-silver transition-all hover:-translate-y-0.5 hover:border-brass/50 hover:text-brass-light" aria-label={`Cart, ${cart.count} items`}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden><path d="M2 3h2.5l2 9h8l2-6H6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="7.5" cy="15" r="1.4" fill="currentColor" /><circle cx="13.5" cy="15" r="1.4" fill="currentColor" /></svg>
              {cart.count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 min-w-[20px] rounded-full bg-gradient-to-br from-brass-light to-brass-dark px-1.5 text-center text-[11px] font-bold leading-5 text-black">{cart.count}</span>
              )}
            </button>
            <span className="hidden md:inline-flex">
              <button
                type="button"
                onClick={() => setQuoteModalOpen(true)}
                className="btn-primary min-h-[44px] !px-5 !py-2.5"
              >
                Request a quote
              </button>
            </span>
            <button
              type="button"
              onClick={() => setMobile(true)}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border hairline text-silver lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobile}
              aria-controls="mobile-nav"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><line x1="2" y1="4.5" x2="16" y2="4.5" stroke="currentColor" strokeWidth="1.8" /><line x1="2" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth={1.8} /><line x1="2" y1="13.5" x2="16" y2="13.5" stroke="currentColor" strokeWidth={1.8} /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Products dropdown: viewport-centered (never anchored to the small
          trigger, so it can't overflow one side), height-capped with its own
          scroll, dismissible via backdrop / Escape / route change. Every
          catalog product is reachable, grouped by its category. */}
      {mega && (
        <div className="fixed inset-0 z-[59] hidden lg:block">
          <div className="absolute bottom-0 left-0 right-0 top-[70px] bg-black/55" onClick={closeMega} aria-hidden />
          <div
            ref={panelRef}
            className="absolute left-1/2 top-[74px] w-[min(980px,calc(100vw-2rem))] -translate-x-1/2"
            onMouseEnter={hoverOpen}
            onMouseLeave={scheduleCloseMega}
          >
            <nav id="products-mega" className="card-premium mega-scroll mega-menu-enter max-h-[calc(100svh-110px)] overflow-auto overscroll-contain bg-ink-900/95 p-5 backdrop-blur-xl" aria-label="Product categories and products">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b hairline pb-3">
                <div>
                  <p className="eyebrow">Catalogue · {products.length} products</p>
                  <p className="mt-1 font-display text-lg font-semibold">Find your fastener</p>
                </div>
                <p className="text-[12px] text-muted">Browse by category.</p>
              </div>

              <div className={cx('mt-4 grid', restGroups.length > 0 ? 'grid-cols-[1.15fr_1fr]' : 'grid-cols-1')}>
                <div className={restGroups.length > 0 ? 'pr-6' : undefined}>
                  {leadGroup && (
                    <section aria-label={leadGroup.group}>
                      <p className="eyebrow mb-3">{leadGroup.group}</p>
                      <div className="grid grid-cols-2 gap-3">
                        {leadGroup.cats.map(categoryTile)}
                        {leadGroup.cats.length % 2 === 1 && (
                          <Link
                            to="/products"
                            onClick={closeMega}
                            className="group/cat flex min-w-0 items-center justify-between gap-2 rounded-xl border border-brass/35 bg-brass/[0.08] px-4 py-3 transition-colors hover:border-brass/60 hover:bg-brass/[0.14]"
                          >
                            <span className="truncate font-display text-[13px] font-semibold text-brass-light">
                              All {leadGroup.group} <span aria-hidden className="inline-block transition-transform group-hover/cat:translate-x-0.5">→</span>
                            </span>
                            <span className="shrink-0 text-[11px] tabular-nums text-brass">{leadTotal}</span>
                          </Link>
                        )}
                      </div>
                    </section>
                  )}

                  {featured && (
                    <section className="mt-5 rounded-xl border border-brass/25 bg-gradient-to-r from-brass/[0.08] to-transparent p-3" aria-label="Featured product">
                      <p className="eyebrow mb-2">Featured product</p>
                      <div className="flex items-center gap-3">
                        <MenuThumb product={featured} size={52} />
                        <div className="min-w-0 flex-1">
                          <Link to={`/products/${featured.slug}`} onClick={closeMega} className="font-display text-[14px] font-semibold hover:text-brass-light">
                            {featured.name}
                          </Link>
                          <p className="truncate text-[12px] text-muted">{featured.shortDescription}</p>
                        </div>
                        <Link to={`/products/${featured.slug}`} onClick={closeMega} className="btn-ghost !px-3 !py-2 !text-[12px]">View</Link>
                      </div>
                    </section>
                  )}
                </div>

                {restGroups.length > 0 && (
                  <div className="space-y-5 border-l hairline pl-6">
                    {restGroups.map(({ group, cats }) => (
                      <section key={group} aria-label={group}>
                        <p className="eyebrow mb-3">{group}</p>
                        <div className="grid grid-cols-1 gap-3">{cats.map(categoryTile)}</div>
                      </section>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-3">
                <p className="min-w-0 flex-1 text-[13px] text-muted">Full catalog — {products.length} WELTOQ products. <span className="whitespace-nowrap text-brass">Standard material · selectable grade · MOQ 100.</span></p>
                <Link to="/products" onClick={closeMega} className="btn-primary shrink-0 !py-2.5 !px-5">
                  View all products
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}

      {mobile && (
        <div ref={drawerRef} className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="absolute inset-0 bg-black/70" onClick={closeMobile} />
          <div id="mobile-nav" className="absolute right-0 top-0 flex h-[100svh] w-[86%] max-w-sm flex-col overflow-y-auto overscroll-contain bg-ink-900 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))]">
            <div className="flex items-center justify-between">
              <p className="font-display text-sm font-bold tracking-[0.18em]">MENU</p>
              <button type="button" onClick={closeMobile} className="grid min-h-[44px] min-w-[44px] place-items-center rounded-md border hairline px-3 text-sm" autoFocus>Close</button>
            </div>
            <nav className="mt-6 flex flex-col" aria-label="Mobile primary">
              {[
                ['Home', '/'],
                ['Products', '/products'],
                ['Industries', '/industries'],
                ['About Us', '/about'],
                ['Contact', '/contact'],
                ['Cart', '/cart'],
              ].map(([label, to]) => (
                <Link key={to} to={to} onClick={closeMobile} className="flex min-h-[44px] items-center border-b hairline text-lg font-semibold">
                  {label}
                </Link>
              ))}
            </nav>

            <p className="eyebrow mb-2 mt-6">Categories · {products.length} products</p>
            <div className="space-y-4">
              {menuGroups.map((group) => {
                const groupCats = menuCategories.filter((c) => c.group === group);
                if (groupCats.length === 0) return null;
                return (
                  <div key={group}>
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-dim">{group}</p>
                    <ul className="divide-y hairline rounded-xl border hairline">
                      {groupCats.map((c) => (
                        <li key={c.id}>
                          <Link
                            to={`/products?category=${encodeURIComponent(c.id)}`}
                            onClick={closeMobile}
                            className="flex min-h-[48px] items-center justify-between gap-2 px-3 text-[14px] font-semibold transition-colors hover:text-brass-light"
                          >
                            <span className="truncate">{c.name}</span>
                            <span className="text-[11px] font-normal text-muted-dim">{c.products.length}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <Link to="/products" onClick={closeMobile} className="btn-ghost mt-4 min-h-[44px] !py-2.5">View all products</Link>

            <div className="mt-auto flex flex-col gap-2 pt-6">
              <button type="button" onClick={() => { closeMobile(); onSearch(); }} className="btn-ghost">Search</button>
              <button
                type="button"
                onClick={() => { closeMobile(); setQuoteModalOpen(true); }}
                className="btn-primary min-h-[44px]"
              >
                Request a quote
              </button>
            </div>
          </div>
        </div>
      )}

      <QuoteRequestModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </>
  );
}
