import { useState, useEffect } from 'react';
import { Play, X, ArrowUpRight } from 'lucide-react';
import { portfolio, business } from '../data/site';
import { PageIntro, CTA, YoutubeIcon } from '../components/Shared';
import { useLang } from '../i18n';

const filters = ['All', 'Videos', 'Weddings', 'Events', 'Baby & Maternity', 'Outdoor', 'Birthday', 'Puberty', '360° Views'];
const thumbFallback = (p) => (e) => { if (e.currentTarget.src !== p.fallback) e.currentTarget.src = p.fallback; };

export default function Portfolio() {
  const { t } = useLang();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const shown = portfolio.filter((p) => filter === 'All' || (filter === 'Videos' ? p.type === 'video' : p.category === filter));

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [selected]);

  return <>
    <PageIntro kicker="A COLLECTION OF MOMENTS" title={'Stories, seen\n*through our lens.*'} description="A selection of celebrations, connections and little moments we've had the joy of documenting." />
    <section className="portfolio-page section-pad">
      <div className="filter-bar">{filters.map((f) => <button className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)} key={f}>{t(f)}</button>)}</div>
      {shown.length === 0 && <p className="empty-note">{t('Coming soon. New stories are being added.')}</p>}
      <div className="gallery-grid video-grid">
        {shown.map((p) => (
          <button className="gallery-card" key={p.id} onClick={() => setSelected(p)} aria-label={`Play: ${p.title}`}>
            <img src={p.image} onError={thumbFallback(p)} alt={p.title} loading="lazy" decoding="async" width="1280" height="720" />
            <span className="play"><Play fill="currentColor" size={22} /></span>
            <span className="gallery-caption"><small>{t(p.category)}</small>{t(p.title)}</span>
          </button>
        ))}
      </div>
      <div className="yt-more">
        <a className="button button-outline" href={business.youtube} target="_blank" rel="noreferrer"><YoutubeIcon size={20} /> {t('Watch more on our YouTube channel')} <ArrowUpRight size={15} /></a>
      </div>
    </section>
    {selected && (
      <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
        <button className="lightbox-close" aria-label="Close" onClick={() => setSelected(null)}><X size={26} /></button>
        <div className="lightbox-content video-pop" onClick={(e) => e.stopPropagation()}>
          <div className="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${selected.video}?autoplay=1&rel=0&modestbranding=1`}
              title={selected.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <p>{t(selected.category)} · {t(selected.title)}</p>
        </div>
      </div>
    )}
    <CTA title="Could your story be next?" />
  </>;
}
