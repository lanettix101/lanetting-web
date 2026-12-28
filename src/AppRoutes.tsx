import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import PortfolioTransition from './components/layout/PortfolioTransition';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { PortfolioRoute, ProjectDetailRoute } from './lib/portfolioRoutes';

const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Cv = lazy(() => import('./pages/Cv'));

function RouteFallback() {
  return <div className="min-h-[100svh]" aria-busy="true" />;
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <PortfolioTransition>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/service/:id" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<PortfolioRoute />} />
          <Route path="/portfolio/:slug" element={<ProjectDetailRoute />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/profile" element={<Cv />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </PortfolioTransition>
  );
}
