import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Phone, Mail, MapPin, Star } from 'lucide-react';
import { services, portfolio, business, testimonials } from '../data/site';
import { ContactForm } from '../components/Shared';
import { useLang } from '../i18n';

export default function Home() {
  const { t, r } = useLang();
  // random order on each visit
  const [reviews] = useState(() => [...testimonials].sort(() => Math.random() - 0.5));
  return <>
    <section className="hero">
      <video className="hero-video" autoPlay muted loop playsInline preload="auto" poster="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=70" aria-hidden="true"><source src="/hero.mp4" type="video/mp4" /></video>
      <div className="hero-overlay" />
      <div className="hero-copy">
        <span className="eyebrow">{t('PHOTOGRAPHY · CINEMATOGRAPHY')}</span>
        <h1>{r('Every picture\nholds a *feeling.*')}</h1>
        <p>{t('All types of photo and video services under one roof. Life moves beautifully fast. We are here to help you keep the moments that matter.')}</p>
        <div className="hero-actions">
          <Link className="button button-light" to="/portfolio">{t('Explore our work')} <ArrowUpRight size={16} /></Link>
          <Link className="text-link" to="/services">{t('Discover what we do')}</Link>
        </div>
      </div>
      <span className="image-note">{t('THE BEGINNING OF YOUR STORY')}</span>
      <a className="scroll-cue" href="#intro"><ArrowDown size={15} /> {t('SCROLL TO EXPLORE')}</a>
    </section>

    <section className="intro section-pad" id="intro">
      <span className="eyebrow">{t('A LITTLE ABOUT US')}</span>
      <div>
        <h2>{r('More than photographs.\n*Memories with meaning.*')}</h2>
        <p>{t("Since 2015, PICSTORY has been documenting life's milestones with a thoughtful eye and a personal touch. We create photography and films of every kind, from grand celebrations to beautifully ordinary moments, because we believe every story deserves to be remembered.")}</p>
        <Link className="text-link" to="/about">{t('Get to know PICSTORY')} <ArrowUpRight size={15} /></Link>
      </div>
      <span className="intro-year">{t('EST. 2015')}</span>
    </section>

    <section className="services-section section-pad">
      <div className="section-heading">
        <div><span className="eyebrow">{t('WHAT WE DO')}</span><h2>{r('Made of moments.\n*Made to last.*')}</h2></div>
        <Link className="text-link" to="/services">{t('All services')} <ArrowUpRight size={15} /></Link>
      </div>
      <div className="service-grid">
        {services.slice(0, 4).map((s, i) => (
          <Link to="/services" className="service-card" key={s.title}>
            <div className="service-image"><img src={s.image} alt={t(s.title)} loading="lazy" decoding="async" width="720" height="540" /><span>0{i + 1}</span></div>
            <h3>{t(s.title)}<ArrowUpRight size={16} /></h3>
            <p>{t(s.desc)}</p>
          </Link>
        ))}
      </div>
    </section>

    <section className="portfolio-preview section-pad">
      <div className="section-heading">
        <div><span className="eyebrow">{t('SELECTED STORIES')}</span><h2>{r('A glimpse through\n*our lens.*')}</h2></div>
        <Link className="text-link" to="/portfolio">{t('View the portfolio')} <ArrowUpRight size={15} /></Link>
      </div>
      <div className="preview-grid">
        {portfolio.slice(0, 3).map((p, i) => (
          <Link to="/portfolio" className={`preview-item preview-${i + 1}`} key={p.title}>
            <img loading="lazy" decoding="async" width="1280" height="720" src={p.image} onError={(e) => { e.currentTarget.src = p.fallback; }} alt={t(p.title)} /><span>{t(p.category)} / {t(p.title)}</span>
          </Link>
        ))}
      </div>
    </section>

    <section className="promise section-pad">
      <div className="promise-image"><img src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" decoding="async" width="720" height="540" /></div>
      <div className="promise-copy">
        <span className="eyebrow">{t('THE PICSTORY APPROACH')}</span>
        <h2>{r('Present in the moment.\n*Thoughtful behind the lens.*')}</h2>
        <p>{t('We take time to understand your people, your plans and what matters most. The result is imagery that feels natural, personal and unmistakably yours.')}</p>
        <Link className="text-link" to="/about">{t('Why PICSTORY')} <ArrowUpRight size={15} /></Link>
      </div>
    </section>

    {testimonials.length > 0 && (
      <section className="testimonials section-pad">
        <div className="section-heading">
          <div><span className="eyebrow">{t('CLIENT STORIES')}</span><h2>{r('Kind words from\n*our clients.*')}</h2></div>
          <a className="g-rating" href={business.reviews} target="_blank" rel="noreferrer">{business.rating && <><Star size={16} fill="currentColor" /><b>{business.rating}</b>{business.ratingCount && <small>({business.ratingCount})</small>}<i /></>}<span>{t('Rating & reviews on Google')}</span> <ArrowUpRight size={15} /></a>
        </div>
        <div className="marquee">
          <div className="marquee-track" style={{ '--n': reviews.length }}>
            {[...reviews, ...reviews].map((x, i) => (
              <figure className="testimonial-card" key={i} aria-hidden={i >= reviews.length || undefined}>
                {x.rating && <div className="stars" aria-label={`${x.rating} out of 5`}>{Array.from({ length: x.rating }, (_, k) => <Star key={k} size={16} fill="currentColor" />)}</div>}
                <blockquote>{x.text}</blockquote>
                <figcaption><span className="avatar">{x.name.trim()[0]}</span><div><b>{x.name}</b><small>{t('Google review')}{x.date ? ` · ${x.date}` : ''}</small></div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    )}

    <section className="home-contact section-pad" id="enquire">
      <div className="home-contact-copy">
        <span className="eyebrow">{t("LET'S MAKE IT LAST")}</span>
        <h2>{r("Your moments are one of a kind.\n*Let's tell the story.*")}</h2>
        <p>{t("Share your date and what you're planning. We'll get back to you quickly to talk through the details.")}</p>
        <ul>
          <li><Phone size={16} /><a href={`tel:${business.phone.replace(/\s/g,'')}`}>{business.phone}</a></li>
          <li><Mail size={16} /><a href={`mailto:${business.email}`}>{business.email}</a></li>
          <li><MapPin size={16} /><span>{t('Tiruppur, Tamil Nadu')}</span></li>
        </ul>
      </div>
      <ContactForm id="home-form" />
    </section>
  </>;
}
