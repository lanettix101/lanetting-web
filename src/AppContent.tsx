import type { ReactNode } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PortfolioTransition from './components/layout/PortfolioTransition';
import WhatsAppButton from './components/ui/WhatsAppButton';
import HeroTerminal from './components/ui/HeroTerminal';
import { LanguageProvider } from './i18n/LanguageContext';

export default function AppContent({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">
          <PortfolioTransition>{children}</PortfolioTransition>
        </main>
        <Footer />
        <HeroTerminal />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
}
