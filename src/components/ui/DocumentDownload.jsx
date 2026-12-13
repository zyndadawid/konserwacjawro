import { useTranslation } from 'react-i18next';
import { documents } from '../../data/documents';
import { resolveDocument } from '../../i18n/content';

export default function DocumentDownload({ documentId, children, download = true, ...props }) {
  const { t, i18n } = useTranslation();
  const document = resolveDocument(documents[documentId], i18n.resolvedLanguage);
  if (!document?.href) return null;
  return <a {...props} href={document.href} hrefLang={document.language} download={download || undefined}>
    {children}{document.missing && <small className="translation-marker" title={t('document.fallback')} aria-label={t('document.fallback')}>PL</small>}
  </a>;
}
