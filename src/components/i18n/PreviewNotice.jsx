import { useTranslation } from 'react-i18next';
export default function PreviewNotice() {
  const { t, i18n } = useTranslation();
  return i18n.resolvedLanguage === 'en' ? <p className="translation-notice" role="status">{t('preview.notice')}</p> : null;
}
