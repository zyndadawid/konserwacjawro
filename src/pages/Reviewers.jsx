import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { rewieverLists } from '../data/rewievers';
import { people } from '../data/people';
export default function Reviewers() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const list = rewieverLists.find(item => item.slug === slug);
  return <main className="page"><h1 className="page-title">{list ? t('reviewers.title', list) : t('reviewers.missing')}</h1>
    {list && (list.reviewerIds.length ? list.reviewerIds.map(id => <section key={id} className="issue-section"><h2>{people[id].name}</h2></section>) : <p className="empty-section">{t('reviewers.empty')}</p>)}
  </main>;
}
