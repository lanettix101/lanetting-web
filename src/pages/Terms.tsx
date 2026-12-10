import LegalDocument from '../components/legal/LegalDocument';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useLanguage } from '../i18n/LanguageContext';
import { legal } from '../content/legal';
import { termsMeta } from '../lib/routeMetaPages';

export default function Terms() {
  const { language } = useLanguage();
  const doc = legal.terms;

  useDocumentMeta(termsMeta(language));
  useScrollToTop();

  return <LegalDocument doc={doc} />;
}
