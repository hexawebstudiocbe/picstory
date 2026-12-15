import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { portfolio } from '../data/site';
import { PageIntro, CTA } from '../components/Shared';
import { useLang } from '../i18n';

const filters = ['All', 'Weddings', 'Couples', 'Maternity', 'Films'];
export default function Portfolio() {
  const { t } = useLang();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const shown = portfolio.filter((p) => filter === 'All' || p.category === filter);
  return <>
    <PageIntro kicker="A COLLECTION OF MOMENTS" title={'Stories, seen\n*through our lens.*'} description="A selection of celebrations, connections and little moments we've had the joy of documenting." />
    <section className="portfolio-page section-pad">
      <div className="filter-bar">{filters.map((f) => <button className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)} key={f}>{t(f)}</button>)}</div>
      <div className="gallery-grid">
        {shown.map((p) => (
          <button className="gallery-card" key={p.title} onClick={() => setSelected(p)}>
            <img src={p.image} alt={t(p.title)} />
            {p.type === 'video' && <span className="play"><Play fill="currentColor" size={18} /></span>}
            <span className="gallery-caption"><small>{t(p.category)}</small>{t(p.title)}</span>
          </button>
        ))}
      </div>
      <p className="asset-note">Portfolio preview images are placeholders. The final gallery will feature PICSTORY's approved client photographs and films.</p>
    </section>
    {selected && (
      <div className="lightbox" onClick={() => setSelected(null)}>
        <button className="lightbox-close" aria-label="Close"><X /></button>
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <img src={selected.image} alt={t(selected.title)} />
          <p>{t(selected.category)} · {t(selected.title)}</p>
          {selected.type === 'video' && <p className="asset-note">Add the client's video URL to enable playback here.</p>}
        </div>
      </div>
    )}
    <CTA title="Could your story be next?" />
  </>;
}
