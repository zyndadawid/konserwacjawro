import { useTranslation } from 'react-i18next';
import { people } from '../../data/people';
import { resources } from '../../i18n/resources';
import { hasContent, resolveContent } from '../../i18n/content';
import Content from '../i18n/Content';
import './articleCard.css';
export default function ArticleCard({ article }) {
  const { t, i18n } = useTranslation();
  return <article className="article-card">
    <Content as="h3" contentKey={article.titleKey} />
    <p>{article.authorIds.map(id => people[id].name).join(', ')}</p>
    {article.DOI && <small>DOI: {article.DOI}</small>}
    {['abstract', 'keywords'].map(field => article[field + 'Key'] && hasContent(resolveContent(resources, article[field + 'Key'], i18n.resolvedLanguage).value) &&
      <div key={field}><h4>{t('article.' + field)}</h4><Content as="p" contentKey={article[field + 'Key']} /></div>)}
  </article>;
}
