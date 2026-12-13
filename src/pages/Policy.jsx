import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PublicationEthics from './PublicationEthics';
import Content from '../components/i18n/Content';
import './pages.css';
export default function Policy() {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  useEffect(() => {
    if (location.hash === '#misja-i-zakres') document.getElementById('misja-i-zakres')?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location.hash, location.key, i18n.resolvedLanguage]);
  return <main className="page policy-page"><h1 className="page-title">{t('nav.policy')}</h1>
    <Content as="div" contentKey="policy.body" blocks /><PublicationEthics />
  </main>;
}
