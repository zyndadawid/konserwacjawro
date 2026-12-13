import { useTranslation } from 'react-i18next';
import { englishEnabled } from '../../i18n/config';

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  return <div className="language-switcher" role="group" aria-label={t('language.label')}>
    {['pl', 'en'].map(language => <button key={language} type="button" lang={language}
      aria-pressed={i18n.resolvedLanguage === language}
      disabled={language === 'en' && !englishEnabled}
      title={language === 'en' && !englishEnabled ? t('language.previewOnly') : language.toUpperCase()}
      onClick={() => i18n.changeLanguage(language)}>{language.toUpperCase()}</button>)}
  </div>;
}
