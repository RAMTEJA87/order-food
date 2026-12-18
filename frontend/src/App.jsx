import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SkeletonCard } from './components/ui';
import { CartProvider } from './features/cart/CartContext';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const StyleGuidePage = lazy(() => import('./pages/StyleGuidePage'));
const MenuPage = lazy(() => import('./features/menu/MenuPage'));
const FoodDetailPage = lazy(() => import('./features/menu/FoodDetailPage'));
const SpecialsPage = lazy(() => import('./features/menu/SpecialsPage'));
const CartPage = lazy(() => import('./features/cart/CartPage'));

function PageFallback() {
  return (
    <div className="min-h-screen bg-warm-cream p-6 max-w-4xl mx-auto space-y-4">
      <SkeletonCard lines={4} />
      <SkeletonCard lines={3} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:category" element={<MenuPage />} />
            <Route path="/food/:id" element={<FoodDetailPage />} />
            <Route path="/specials" element={<SpecialsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/style-guide" element={<StyleGuidePage />} />
            <Route path="*" element={<Navigate to="/menu" replace />} />
          </Routes>
        </Suspense>
      </CartProvider>
    </BrowserRouter>
  );
}
