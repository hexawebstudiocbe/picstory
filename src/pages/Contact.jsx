import { ArrowUpRight, MapPin, Phone, Clock, Mail } from 'lucide-react';
import { business } from '../data/site';
import { PageIntro, ContactForm } from '../components/Shared';
import { useLang } from '../i18n';

export default function Contact() {
  const { t } = useLang();
  return <>
    <PageIntro kicker="WE'D LOVE TO HEAR FROM YOU" title={"Let's make\n*something memorable.*"} description="Tell us what you're planning, ask a question or simply say hello. We'll take it from there." />
    <section className="contact-layout section-pad">
      <ContactForm id="contact-page-form" />
      <aside className="contact-details">
        <span className="eyebrow">{t('VISIT OR CONNECT')}</span>
        <div className="detail"><MapPin /><div><b>{t('Our studio')}</b><p>{business.address}</p><a href={business.map} target="_blank" rel="noreferrer">{t('Get directions ↗')}</a></div></div>
        <div className="detail"><Phone /><div><b>{t('Call / WhatsApp')}</b><p><a href={`tel:${business.phone.replace(/\s/g,'')}`}>{business.phone}</a><br /><a href={`tel:${business.alternate.replace(/\s/g,'')}`}>{business.alternate}</a></p></div></div>
        <div className="detail"><Mail /><div><b>{t('Email')}</b><p><a href={`mailto:${business.email}`}>{business.email}</a></p></div></div>
        <div className="detail"><Clock /><div><b>{t('Working hours')}</b><p>{t(business.hours)}</p></div></div>
        <a className="map-link" href={business.map} target="_blank" rel="noreferrer">{t('Open Google Maps')} <ArrowUpRight size={15} /></a>
      </aside>
    </section>
    <section className="map-section"><iframe title="PICSTORY location map" src="https://maps.google.com/maps?q=11.1842463,77.3514479&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></section>
  </>;
}
