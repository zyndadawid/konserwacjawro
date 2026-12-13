import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { footerLinks } from '../../../data/footer';
import { site } from '../../../data/site';
import Content from '../../i18n/Content';
import './footer.css';

export default function Footer() {
  const { t } = useTranslation();
  return <footer className="footer"><div className="container footer-inner">
    <div className="footer-block"><h4>{site.journal}</h4>
      <a href={site.institutionUrl} className="footer-link"><Content contentKey={site.institutionKey} /></a>
    </div>
    <div className="footer-block"><h4>{t('footer.navigation')}</h4>
      {footerLinks.map(link => <NavLink key={link.id} to={link.path} className="footer-link">{t(link.labelKey)}</NavLink>)}
    </div>
    <div className="footer-block"><h4>{t('nav.contact')}</h4>
      <a href={`mailto:${site.email}`} className="footer-link">{site.email}</a><p>{site.copyright}</p>
    </div>
  </div></footer>;
}
