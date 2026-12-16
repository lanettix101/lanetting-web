import { BrowserRouter } from 'react-router-dom';
import AppContent from './AppContent';
import AppRoutes from './AppRoutes';
import SiteAnalytics from './lib/analytics';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <SiteAnalytics />
      <AppContent>
        <AppRoutes />
      </AppContent>
    </BrowserRouter>
  );
}
