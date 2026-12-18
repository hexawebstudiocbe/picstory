import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/site';
import { PageIntro, CTA } from '../components/Shared';
import { useLang } from '../i18n';

export default function Services() {
  const { t } = useLang();
  return <>
    <PageIntro kicker="WHAT WE CAN CREATE TOGETHER" title={'Your moments.\n*Our point of view.*'} description="From once-in-a-lifetime celebrations to the everyday milestones worth holding onto, find the right way to tell your story." />
    <section className="all-services section-pad">
      {services.map((s, i) => (
        <article className="service-row" key={s.title} id={s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}>
          <div className="service-row-image"><img src={s.image} alt={t(s.title)} loading="lazy" decoding="async" width="720" height="540" /></div>
          <div className="service-row-copy">
            <span className="eyebrow">{t('SERVICE')} 0{i + 1}</span>
            <h2>{t(s.title)}</h2>
            <p>{t(s.desc)}</p>
            <Link className="text-link" to="/contact">{t('Enquire about this service')} <ArrowUpRight size={15} /></Link>
          </div>
        </article>
      ))}
    </section>
    <CTA title="Not sure what you need?" text="Tell us a little about your occasion and we'll help you find the right fit." />
  </>;
}
