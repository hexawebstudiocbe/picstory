import { Check, ArrowUpRight } from 'lucide-react';
import { packages, addons, process, business, priceGuide } from '../data/site';
import { PageIntro, CTA } from '../components/Shared';
import { useLang } from '../i18n';

export default function Packages() {
  const { t } = useLang();
  return <>
    <PageIntro kicker="THOUGHTFUL OPTIONS, MADE PERSONAL" title={'The right way\n*to remember.*'} description="Every celebration has its own rhythm. Explore our starting package ideas and speak with us for a quote shaped around your plans." />
    <section className="packages section-pad">
      <div className="package-grid">
        {packages.map((p) => (
          <article className={p.featured ? 'package-card featured' : 'package-card'} key={p.name}>
            {p.featured && <span className="package-label">{t('A POPULAR CHOICE')}</span>}
            <span className="eyebrow">{t('PICSTORY COLLECTION')}</span>
            <h2>{t(p.name)}</h2>
            <p>{t(p.note)}</p>
            <div className="package-price">{t(p.price)}</div>
            <ul>{p.items.map((item) => <li key={item}><Check size={15} />{t(item)}</li>)}</ul>
            <a className={p.featured ? 'button button-dark' : 'button button-outline'} href={`https://wa.me/91${business.whatsapp}?text=${encodeURIComponent(`Hi PICSTORY, I would like to know more about the ${p.name} package.`)}`} target="_blank" rel="noreferrer">{t('Enquire about this')} <ArrowUpRight size={15} /></a>
          </article>
        ))}
      </div>
      <div className="price-guide"><span className="eyebrow">{t('PRICE GUIDE')}</span><div className="price-list">{priceGuide.map(([n, v]) => <div className="price-row" key={n}><span>{t(n)}</span><b>{v}</b></div>)}</div><p>{t('Indicative ranges. Your final quote depends on your events, crew and deliverables.')}</p></div>
      <div className="addons"><span className="eyebrow">{t('ADD-ONS & EXTRAS')}</span><div className="addon-list">{addons.map((a) => <span key={a}><Check size={13} />{t(a)}</span>)}</div></div>
      <div className="steps"><span className="eyebrow">{t('HOW IT WORKS')}</span><div className="step-grid">{process.map(([h, d], i) => <div className="step" key={h}><b>0{i + 1}</b><h3>{t(h)}</h3><p>{t(d)}</p></div>)}</div></div>
      <p className="asset-note">These are proposed package structures, not confirmed inclusions or prices. Final packages, deliverables, timelines and rates must be approved by PICSTORY.</p>
      <div className="package-note"><h3>{t('Looking for something specific?')}</h3><p>{t('We can discuss custom combinations, additional events, albums and other requirements.')}</p><a className="text-link" href={`https://wa.me/91${business.whatsapp}`}>{t('Ask for a custom quote')} <ArrowUpRight size={15} /></a></div>
    </section>
    <CTA title="Let's find the right fit." text="Share your date, venue and what you'd like us to capture." />
  </>;
}
