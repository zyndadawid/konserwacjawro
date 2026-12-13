import { useTranslation } from 'react-i18next';
import DocumentDownload from '../components/ui/DocumentDownload';
import './pages.css';
export default function ReviewForm() {
  const { t } = useTranslation();
  return <main className="page"><h1 className="page-title">{t('nav.reviewForm')}</h1>
    <DocumentDownload documentId="review-form">{t('download.review')}</DocumentDownload>
  </main>;
}
