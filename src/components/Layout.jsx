import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { business, services } from '../data/site';
import { useLang } from '../i18n';
import CameraCursor from './CameraCursor';
import { InstagramIcon, YoutubeIcon, WhatsappIcon } from './Shared';
const links = [['Home','/'],['About','/about'],['Services','/services'],['Portfolio','/portfolio'],['Packages','/packages'],['Contact','/contact']];
const slug=(x)=>x.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export function Layout(){
 const {lang,setLang,t}=useLang();
 const [open,setOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 const {pathname,hash}=useLocation();
 const [sub,setSub]=useState(false);
 const [hold,setHold]=useState(false);
 useEffect(()=>{setOpen(false);setSub(false);if(hash){const id=hash.slice(1);const tm=setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'center'}),120);return()=>clearTimeout(tm)}window.scrollTo(0,0)},[pathname,hash]);
 useEffect(()=>{const block=e=>{if(e.target.closest&&e.target.closest('img,video'))e.preventDefault()};document.addEventListener('contextmenu',block);document.addEventListener('dragstart',block);return()=>{document.removeEventListener('contextmenu',block);document.removeEventListener('dragstart',block)}},[]);
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>10);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
 useEffect(()=>{
  const sel='.section-heading,.intro>div,.service-card,.preview-item,.promise-image,.promise-copy,.cta-section>*,.about-feature>*,.value-grid>article,.service-row-image,.service-row-copy,.package-card,.package-note,.gallery-card,.filter-bar,.contact-form,.contact-details,.home-contact-copy,.home-contact .contact-form';
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  const t=setTimeout(()=>document.querySelectorAll(sel).forEach((el,i)=>{if(el.classList.contains('in'))return;el.classList.add('reveal');el.style.setProperty('--d',((i%4)*90)+'ms');io.observe(el)}),30);
  return()=>{clearTimeout(t);io.disconnect()};
 },[pathname]);
 return <><CameraCursor/><header className={scrolled?'header scrolled':'header'}><Link to="/" className="brand"><img src="/images/logo.png" alt="PICSTORY - Freeze your memories" draggable="false" width="166" height="54" fetchpriority="high"/></Link><nav className={open?'nav open':'nav'}>{links.map(([label,path])=>path==='/services'
  ?<div key={path} className={'nav-item has-sub'+(sub?' sub-open':'')+(hold?' hold':'')} onMouseLeave={()=>setHold(false)}><NavLink to={path} onClick={e=>{e.currentTarget.blur();setHold(true);setOpen(false)}}>{t(label)}</NavLink><button type="button" className="sub-toggle" aria-label="Show services" aria-expanded={sub} onClick={()=>setSub(!sub)}><ChevronDown size={15}/></button><div className="dropdown">{services.map(s=><Link key={s.title} to={`/services#${slug(s.title)}`} onClick={e=>{e.currentTarget.blur();setHold(true);setOpen(false);setSub(false)}}>{t(s.title)}</Link>)}</div></div>
  :<NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{t(label)}</NavLink>)}<button className="lang-toggle" onClick={()=>setLang(lang==='en'?'ta':'en')} aria-label="Switch language"><span className={lang==='en'?'on':''}>EN</span><span className={lang==='ta'?'on':''}>தமிழ்</span></button><a className="nav-cta" href={`https://wa.me/91${business.whatsapp}`} target="_blank" rel="noreferrer">{t("Let's talk")} <ArrowUpRight size={15}/></a></nav><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></header><main><Outlet/></main><footer className="footer"><div className="footer-top"><div><Link to="/" className="brand footer-brand"><img src="/images/logo.png" alt="PICSTORY - Freeze your memories" draggable="false" width="166" height="54" fetchpriority="high"/></Link><p>{t('We turn fleeting moments into memories\nyou can return to, again and again.').split('\n').map((l,i)=><span key={i}>{i>0&&<br/>}{l}</span>)}</p></div><div><span className="eyebrow">{t("EXPLORE")}</span>{links.slice(1).map(([l,p])=><Link key={p} to={p}>{t(l)}</Link>)}</div><div><span className="eyebrow">{t("SAY HELLO")}</span><a href={`tel:${business.phone.replace(/\s/g,'')}`}>{business.phone}</a><a href={`tel:${business.alternate.replace(/\s/g,'')}`}>{business.alternate}</a><a href={`mailto:${business.email}`}>{business.email}</a><span>{t(business.hours)}</span></div><div><span className="eyebrow">{t("FOLLOW ALONG")}</span><div className="socials"><a className="social" href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={22}/></a><a className="social" href={business.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon size={22}/></a><a className="social" href={`https://wa.me/91${business.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappIcon size={22}/></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} PICSTORY. {t('All rights reserved.')}</span><span>{business.address}</span></div></footer><a className="whatsapp" href={`https://wa.me/91${business.whatsapp}?text=${encodeURIComponent('Hi PICSTORY, I would like to enquire about a photoshoot.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsappIcon size={22} color="#fff"/><span>{t('Chat with us')}</span></a></>;
}
