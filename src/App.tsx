import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { SearchOverlay } from './components/products/ProductSearch';
import { NutBoltLoader } from './components/ui/NutBoltLoader';
import { HomePage } from './pages/HomePage';
import { useReducedMotion, useIsMobile } from './hooks/useMediaQuery';

// Route-level code splitting keeps the 3D-heavy home page from shipping the
// admin console, catalogue filters and checkout form in the first bundle.
const ProductsPage = lazy(() => import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const QuotePage = lazy(() => import('./pages/QuotePage').then((m) => ({ default: m.QuotePage })));
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.NotFoundPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const RenderHarnessPage = lazy(() => import('./pages/RenderHarnessPage').then((m) => ({ default: m.RenderHarnessPage })));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Temporarily disable CSS smooth-scroll: behavior:'auto' still inherits it.
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      // Pathname-only: query-param changes (catalog typing) must NOT yank scroll.
      window.scrollTo(0, 0);
    }
    root.style.scrollBehavior = previous;
  }, [pathname, hash]);
  return null;
}

/**
 * Releases the cold-load overlay in index.html. The overlay plays a fixed
 * 3.4s assembly and then holds; this signal is what lets it finish, so the
 * reveal only happens once React has mounted and webfonts have settled.
 */
type BootWindow = Window & { __weltoq?: { ready?: () => void } };

function BootSignal() {
  useEffect(() => {
    const w = window as BootWindow;
    let done = false;
    const signal = () => {
      if (done) return;
      done = true;
      try {
        w.__weltoq?.ready?.();
      } catch {
        /* overlay already removed */
      }
    };
    // Two frames past the first commit = a painted, stable layout to reveal.
    const afterPaint = () => requestAnimationFrame(() => requestAnimationFrame(signal));
    const fonts = document.fonts;
    if (fonts && typeof fonts.ready?.then === 'function') {
      // A slow webfont must never hold the reveal hostage.
      const cap = window.setTimeout(afterPaint, 1200);
      fonts.ready
        .then(() => {
          window.clearTimeout(cap);
          afterPaint();
        })
        .catch(() => {
          window.clearTimeout(cap);
          afterPaint();
        });
      return () => window.clearTimeout(cap);
    }
    afterPaint();
    return undefined;
  }, []);
  return null;
}

/** Route-chunk fallback. Delayed so a cached chunk never flashes a loader. */
function RouteFallback() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setShow(true), 260);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <main
      className="shell flex min-h-[70svh] items-center justify-center pb-20 pt-32"
      aria-busy={show ? undefined : true}
    >
      {show ? <NutBoltLoader variant="route" label="Loading catalogue" /> : null}
    </main>
  );
}

function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const { pathname } = useLocation();
  const isRenderHarness = pathname.includes('/__render');

  if (isRenderHarness) {
    return (
      <Suspense fallback={<p className="p-8 text-muted">Loading render harness…</p>}>
        <Routes>
          <Route path="/__render/:id/:view" element={<RenderHarnessPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <BootSignal />
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header onSearch={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <div id="main" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage reducedMotion={reducedMotion} isMobile={isMobile} />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/legal/:doc" element={<LegalPage />} />
            {import.meta.env.DEV && <Route path="/__render/:id/:view" element={<RenderHarnessPage />} />}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>
      <Footer key={pathname} />
    </>
  );
}

export function App() {
  // '/FASTENERS' on GitHub Pages project hosting, '' in local dev.
  const basename = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

  return (
    <BrowserRouter basename={basename || undefined}>
      <AppShell />
    </BrowserRouter>
  );
}