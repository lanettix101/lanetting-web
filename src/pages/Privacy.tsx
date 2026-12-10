import LegalDocument from '../components/legal/LegalDocument';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useLanguage } from '../i18n/LanguageContext';
import { legal } from '../content/legal';
import { privacyMeta } from '../lib/routeMetaPages';

export default function Privacy() {
  const { language } = useLanguage();
  const doc = legal.privacy;

  useDocumentMeta(privacyMeta(language));
  useScrollToTop();

  return <LegalDocument doc={doc} />;
}
