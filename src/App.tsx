import { BrowserRouter } from 'react-router-dom';
import AppContent from './AppContent';
import AppRoutes from './AppRoutes';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <AppContent>
        <AppRoutes />
      </AppContent>
    </BrowserRouter>
  );
}
