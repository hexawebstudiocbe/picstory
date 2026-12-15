import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { business } from '../data/site';
import { useLang } from '../i18n';
import { InstagramIcon, YoutubeIcon, WhatsappIcon } from './Shared';
const links = [['Home','/'],['About','/about'],['Services','/services'],['Portfolio','/portfolio'],['Packages','/packages'],['Contact','/contact']];
export function Layout(){
 const {lang,setLang,t}=useLang();
 const [open,setOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 const {pathname}=useLocation();
 useEffect(()=>{window.scrollTo(0,0);setOpen(false)},[pathname]);
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>10);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
 useEffect(()=>{
  const sel='.section-heading,.intro>div,.service-card,.preview-item,.promise-image,.promise-copy,.cta-section>*,.about-feature>*,.value-grid>article,.service-row,.package-card,.package-note,.gallery-card,.filter-bar,.contact-form,.contact-details,.home-contact-copy,.home-contact .contact-form';
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  const t=setTimeout(()=>document.querySelectorAll(sel).forEach((el,i)=>{if(el.classList.contains('in'))return;el.classList.add('reveal');el.style.setProperty('--d',((i%4)*90)+'ms');io.observe(el)}),30);
  return()=>{clearTimeout(t);io.disconnect()};
 },[pathname]);
 return <><header className={scrolled?'header scrolled':'header'}><Link to="/" className="brand">PICSTORY<span>.</span><small>{t('FREEZE YOUR MEMORIES')}</small></Link><nav className={open?'nav open':'nav'}>{links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{t(label)}</NavLink>)}<button className="lang-toggle" onClick={()=>setLang(lang==='en'?'ta':'en')} aria-label="Switch language"><span className={lang==='en'?'on':''}>EN</span><span className={lang==='ta'?'on':''}>தமிழ்</span></button><a className="nav-cta" href={`https://wa.me/91${business.whatsapp}`} target="_blank" rel="noreferrer">{t("Let's talk")} <ArrowUpRight size={15}/></a></nav><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></header><main><Outlet/></main><footer className="footer"><div className="footer-top"><div><Link to="/" className="brand footer-brand">PICSTORY<span>.</span><small>{t('FREEZE YOUR MEMORIES')}</small></Link><p>{t('We turn fleeting moments into memories\nyou can return to, again and again.').split('\n').map((l,i)=><span key={i}>{i>0&&<br/>}{l}</span>)}</p></div><div><span className="eyebrow">{t("EXPLORE")}</span>{links.slice(1).map(([l,p])=><Link key={p} to={p}>{t(l)}</Link>)}</div><div><span className="eyebrow">{t("SAY HELLO")}</span><a href={`tel:${business.phone}`}>{business.phone}</a><a href={`tel:${business.alternate}`}>{business.alternate}</a><a href={`mailto:${business.email}`}>{business.email}</a><span>{t(business.hours)}</span></div><div><span className="eyebrow">{t("FOLLOW ALONG")}</span><div className="socials"><a className="social" href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={22}/></a><a className="social" href={business.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon size={22}/></a><a className="social" href={`https://wa.me/91${business.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappIcon size={22}/></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} PICSTORY. {t('All rights reserved.')}</span><span>{business.address}</span></div></footer><a className="whatsapp" href={`https://wa.me/91${business.whatsapp}?text=${encodeURIComponent('Hi PICSTORY, I would like to enquire about a photoshoot.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsappIcon size={22} color="#fff"/><span>{t('Chat with us')}</span></a></>;
}
