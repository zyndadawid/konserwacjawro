import { useTranslation } from 'react-i18next';
import { scientificBoardData } from '../data/scientificBoardData';
import PersonCard from '../components/journal/PersonCard';
import './pages.css';
export default function ScientificBoard() {
  const { t } = useTranslation();
  return <main className="page"><h1 className="page-title">{t('nav.board')}</h1>
    <article className="profile-grid">{scientificBoardData.map(member => <PersonCard key={member.id} member={member} />)}</article>
  </main>;
}
