import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SkeletonCard } from './components/ui';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const StyleGuidePage = lazy(() => import('./pages/StyleGuidePage'));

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
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/style-guide" element={<StyleGuidePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
