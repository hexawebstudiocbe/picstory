import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { business } from '../data/site';
import { useLang } from '../i18n';

/* Original brand icons */
export const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <defs>
      <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
        <stop offset="0" stopColor="#fdf497" />
        <stop offset=".05" stopColor="#fdf497" />
        <stop offset=".45" stopColor="#fd5949" />
        <stop offset=".6" stopColor="#d6249f" />
        <stop offset=".9" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig-grad)" />
    <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="16.4" cy="7.6" r="1.1" fill="#fff" />
  </svg>
);

export const YoutubeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#FF0000" />
    <path d="M9.8 8.8v6.4l5.6-3.2z" fill="#fff" />
  </svg>
);

export const WhatsappIcon = ({ size = 20, color = '#25D366' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export function PageIntro({ kicker, title, description }) {
  const { t, r } = useLang();
  return (
    <section className="page-intro">
      <span className="eyebrow">{t(kicker)}</span>
      <h1>{r(title)}</h1>
      {description && <p>{t(description)}</p>}
    </section>
  );
}

export function CTA({ title = 'Have a story in mind?', text = 'Tell us what you are celebrating. We would love to hear about it.', button = 'Start a conversation' }) {
  const { t } = useLang();
  return (
    <section className="cta-section">
      <span className="eyebrow">{t("LET'S MAKE IT LAST")}</span>
      <h2>{t(title)}</h2>
      <p>{t(text)}</p>
      <Link className="button button-dark" to="/contact">{t(button)} <ArrowUpRight size={16} /></Link>
    </section>
  );
}

export function ContactForm({ id }) {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '', message: '' });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const text = () =>
    `Hello PICSTORY!\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nEvent date: ${form.date || 'Not decided'}\nMessage: ${form.message}`;
  const submit = (e) => {
    e.preventDefault();
    window.open(`https://wa.me/91${business.whatsapp}?text=${encodeURIComponent(text())}`, '_blank', 'noopener,noreferrer');
  };
  const sendEmail = () => {
    if (!form.name || !form.phone) return document.getElementById(`${id}-name`)?.reportValidity();
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent('Enquiry from ' + form.name)}&body=${encodeURIComponent(text())}`;
  };
  return (
    <form className="contact-form" onSubmit={submit} id={id}>
      <span className="eyebrow">{t("SEND AN ENQUIRY")}</span>
      <label>{t("Your name")}<input id={`${id}-name`} required name="name" value={form.name} onChange={update} placeholder={t("Enter your name")} /></label>
      <label>{t("Phone number")}<input required name="phone" type="tel" value={form.phone} onChange={update} placeholder={t("Your contact number")} /></label>
      <label>{t("What are you looking for?")}
        <select required name="service" value={form.service} onChange={update}>
          <option value="">{t("Choose a service")}</option>
          <option value="Wedding photography">{t("Wedding photography")}</option>
          <option value="Wedding cinematography">{t("Wedding cinematography")}</option>
          <option value="Pre-wedding">{t("Pre-wedding")}</option>
          <option value="Maternity / Baby">{t("Maternity / Baby")}</option>
          <option value="Event photography">{t("Event photography")}</option>
          <option value="Other">{t("Other")}</option>
        </select>
      </label>
      <label>{t("Event date")}<input name="date" type="date" value={form.date} onChange={update} /></label>
      <label className="full">{t("Tell us a little more")}<textarea name="message" rows="4" value={form.message} onChange={update} placeholder={t("Venue, occasion, questions...")} /></label>
      <button className="button button-dark button-wa" type="submit"><WhatsappIcon size={17} color="#fff" /> {t("Send on WhatsApp")}</button>
      <button className="button button-outline" type="button" onClick={sendEmail}><Mail size={16} /> {t("Send by email")}</button>
      <small className="form-note">{t("This form opens WhatsApp or your email app with your enquiry details. Nothing is stored on this website.")}</small>
    </form>
  );
}
