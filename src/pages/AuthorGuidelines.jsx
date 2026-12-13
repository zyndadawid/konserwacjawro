import { useTranslation } from 'react-i18next';
import DocumentDownload from '../components/ui/DocumentDownload';
import './pages.css';
export default function AuthorGuidelines() {
  const { t } = useTranslation();
  return <main className="page"><h1 className="page-title">{t('authors.title')}</h1>
    <DocumentDownload documentId="author-guidelines">{t('download.guidelines')}</DocumentDownload>
  </main>;
}
