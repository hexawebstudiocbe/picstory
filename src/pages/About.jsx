import { PageIntro, CTA } from '../components/Shared';
import { useLang } from '../i18n';

const values = [
  ['01', 'Be present', 'The best moments often happen between the planned ones. We look for them.'],
  ['02', 'Keep it personal', 'Every person and celebration is different. Your photographs should feel that way too.'],
  ['03', 'Care about the details', 'From the first conversation to the final delivery, every detail matters.']
];
export default function About() {
  const { t, r } = useLang();
  return <>
    <PageIntro kicker="THE PEOPLE BEHIND THE PICTURES" title={'A love for stories.\n*A life behind the lens.*'} description="At PICSTORY, we believe the most meaningful photographs do more than show how a moment looked. They bring back how it felt." />
    <section className="about-feature">
      <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1100&q=72" alt="" loading="lazy" decoding="async" width="720" height="540" />
      <div>
        <span className="eyebrow">{t('OUR STORY · SINCE 2015')}</span>
        <h2>{r('Rooted in passion.\n*Driven by people.*')}</h2>
        <p>{t("What began with a love for capturing life's little details has grown into a photography and cinematography studio serving people and celebrations in and around Tiruppur.")}</p>
        <p>{t('We approach every assignment with curiosity, care and respect for the people in front of our camera. Your story is never just another project to us.')}</p>
      </div>
    </section>
    <section className="values section-pad">
      <span className="eyebrow">{t('WHAT GUIDES US')}</span>
      <div className="value-grid">{values.map(([n, h, p]) => <article key={n}><b>{n}</b><h3>{t(h)}</h3><p>{t(p)}</p></article>)}</div>
    </section>
    <CTA />
  </>;
}
