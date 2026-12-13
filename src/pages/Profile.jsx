import { useTranslation } from 'react-i18next';
import { profileData } from '../data/profile';
import Content from '../components/i18n/Content';
import './pages.css';
export default function Profile() {
  const { t } = useTranslation();
  return <main className="page"><h1 className="page-title">{t('nav.profile')}</h1>
    <div className="profile-grid">{profileData.map(item => <div className="profile-item" key={item.id}>
      <strong>{t(item.labelKey)}</strong>{item.valueKey ? <Content contentKey={item.valueKey} /> : <span>{item.value}</span>}
    </div>)}</div>
  </main>;
}
