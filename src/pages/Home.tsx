import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import Hero from '../components/sections/Hero';
import FeaturedProjectsCarousel from '../components/sections/FeaturedProjectsCarousel';
import Timeline from '../components/sections/Timeline';
import Services from '../components/sections/Services';
import Platforms from '../components/sections/Platforms';
import Contact from '../components/sections/Contact';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { homeMeta } from '../lib/routeMeta';

export default function Home() {
  const location = useLocation();
  const { language, t } = useLanguage();

  useDocumentMeta(homeMeta(language));

  useScrollToTop();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <>
      <Hero />
      <FeaturedProjectsCarousel language={language} ariaLabel={t.portfolioCarousel.ariaLabel} />
      <Timeline />
      <Services />
      <Platforms />
      <Contact />
    </>
  );
}
