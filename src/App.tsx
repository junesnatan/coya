import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProductPage } from './pages/ProductPage';
import { ShippingReturnsPage } from './pages/ShippingReturnsPage';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const el = document.getElementById(targetId);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return null;
}

interface AppContentProps {
  fetchImpl?: typeof fetch;
  initialTimeZone?: string;
}

export function AppContent({ fetchImpl, initialTimeZone }: AppContentProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <CurrencyProvider fetchImpl={fetchImpl} initialTimeZone={initialTimeZone}>
      <CartProvider>
        <ScrollManager />
        <div className="flex min-h-screen flex-col bg-coya-ivory text-coya-espresso">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/produit/:productId"
                element={<ProductPage onOpenCheckout={() => setCheckoutOpen(true)} />}
              />
              <Route path="/creme.html" element={<Navigate to="/produit/creme" replace />} />
              <Route path="/lait.html" element={<Navigate to="/produit/lait" replace />} />
              <Route path="/lotion.html" element={<Navigate to="/produit/lotion" replace />} />
              <Route path="/mentions-legales" element={<LegalPage />} />
              <Route path="/confidentialite" element={<PrivacyPage />} />
              <Route path="/livraison-retours" element={<ShippingReturnsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
          <CartDrawer onProceedToCheckout={() => setCheckoutOpen(true)} />
          <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
        </div>
      </CartProvider>
    </CurrencyProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppContent />
    </BrowserRouter>
  );
}
