import { useTranslation } from 'react-i18next';
import { editorialTeamData } from '../data/editorialTeam';
import PersonCard from '../components/journal/PersonCard';
import './pages.css';
export default function EditorialTeam() {
  const { t } = useTranslation();
  return <main className="page"><h1 className="page-title">{t('nav.team')}</h1>
    <article className="profile-grid">{editorialTeamData.map(member => <PersonCard key={member.id} member={member} editorial />)}</article>
  </main>;
}
