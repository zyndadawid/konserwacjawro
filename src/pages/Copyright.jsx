import { useTranslation } from 'react-i18next';
import DocumentDownload from '../components/ui/DocumentDownload';
import './pages.css';
export default function Copyright() {
  const { t } = useTranslation();
  return <main className="page"><h1 className="page-title">{t('nav.copyright')}</h1>
    <DocumentDownload documentId="author-statement">{t('download.statement')}</DocumentDownload>
  </main>;
}
