import { Fragment } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { issues } from '../data/issues';
import { resources } from '../i18n/resources';
import { hasContent, resolveContent } from '../i18n/content';
import ArticleCard from '../components/journal/ArticleCard';
import DocumentDownload from '../components/ui/DocumentDownload';
import Content from '../components/i18n/Content';
export default function Issue() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const issue = issues.find(item => item.slug === slug);
  if (!issue) return <main className="page"><h1>{t('issue.missing')}</h1></main>;
  return <main className="page"><h1 className="page-title">{t('issue.title', issue)}</h1>
    {issue.cover && <img src={issue.cover} alt={t('issue.cover', issue)} className="issue-cover" />}
    {issue.pdfId && <p><DocumentDownload documentId={issue.pdfId} download={false} className="pdf-link">📄 {t('issue.download')}</DocumentDownload></p>}
    {issue.contentsPdfId && <p><DocumentDownload documentId={issue.contentsPdfId} download={false} className="pdf-link" target="_blank" rel="noopener noreferrer">📄 {t('issue.contents')}</DocumentDownload></p>}
    {issue.sections.map(section => <section key={section.id} className="issue-section">
      {hasContent(resolveContent(resources, section.titleKey, i18n.resolvedLanguage).value) && <Content as="h2" contentKey={section.titleKey} />}
      {section.articles.length ? section.articles.map(article => <Fragment key={article.id}>
        <ArticleCard article={article} />
        {article.pdfId && <DocumentDownload documentId={article.pdfId} download={false} className="pdf-link" target="_blank" rel="noopener noreferrer">📄 {t('article.download')}</DocumentDownload>}
      </Fragment>) : <p className="empty-section">{t('issue.empty')}</p>}
    </section>)}
  </main>;
}
