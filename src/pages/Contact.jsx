import { useTranslation } from 'react-i18next';
import { site } from '../data/site';
import Content from '../components/i18n/Content';
import './pages.css';
export default function Contact() {
  const { t } = useTranslation();
  return <main className="page contact-page"><h1 className="page-title">{t('nav.contact')}</h1>
    <section className="contact-details" aria-labelledby="contact-editorial-office">
      <h2 id="contact-editorial-office">{t('contact.office')}</h2><p className="contact-journal">{site.fullTitle}</p>
      <address><Content contentKey="contact.department" /><br /><Content contentKey={site.institutionKey} /></address>
      <Content as="p" contentKey="contact.intro" /><a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
    </section>
  </main>;
}
