import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send, ArrowRight, Wrench, Search, Loader2, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { Reveal, SectionHeading, PageHero } from '../components/ui';
import { BRAND, API_BASE, telLink, waLink, formatPhone } from '../config';

import shopShelves from '../assets/img/shop_shelves.webp';
import storefront from '../assets/img/storefront.webp';
import counter from '../assets/img/counter.webp';

const topics = ['Repair enquiry', 'Price / quote', 'Buy a phone or accessory', 'Business / retail partnership', 'Something else'];

export default function Contact() {
  const empty = { name: '', phone: '', email: '', topic: topics[0], message: '', website: '' };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const whatsappText = `Hi ${BRAND.name},\n\nName: ${form.name.trim()}${form.phone ? `\nPhone: ${form.phone}` : ''}\nTopic: ${form.topic}\n\n${form.message.trim()}`;

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your name';
    if (!/^[6-9]\d{9}$/.test(form.phone)) er.phone = 'Enter your 10-digit mobile number';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) er.email = 'Enter a valid email or leave it empty';
    if (form.message.trim().length < 5) er.message = 'Tell us a little about what you need';
    setErrors(er);
    setServerError('');
    if (Object.keys(er).length) return;

    setSending(true);
    try {
      await axios.post(`${API_BASE}/api/contacts`, {
        name: form.name.trim(), phone: form.phone, email: form.email.trim(),
        topic: form.topic, message: form.message.trim(), website: form.website,
      }, { timeout: 15000 });
      setSent(true);
    } catch (err) {
      setServerError(err.response?.data?.error || 'We could not send your message right now. Please call or WhatsApp us instead.');
    } finally {
      setSending(false);
    }
  };

  const cards = [
    { icon: Phone, title: 'Call us', lines: BRAND.phones.map(formatPhone), href: telLink(), cta: 'Call now' },
    { icon: FaWhatsapp, title: 'WhatsApp', lines: [formatPhone(BRAND.primaryPhone), 'Photos of the damage help us quote faster'], href: waLink(), cta: 'Start chat', external: true },
    { icon: Mail, title: 'Email', lines: [BRAND.email, 'We respond within 24 hours'], href: `mailto:${BRAND.email}`, cta: 'Send email' },
    { icon: MapPin, title: 'Visit', lines: [BRAND.address.line1, BRAND.address.line2], href: BRAND.mapLink, cta: 'Get directions', external: true },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let’s get your device <span className="gold-text">back to its best</span></>}
        subtitle="Call, WhatsApp, email or just walk in. A real person from our store will help you, not a bot."
        image={shopShelves}
      >
        <a href={telLink()} className="btn-gold"><Phone size={16} /> {formatPhone(BRAND.primaryPhone)}</a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-light"><FaWhatsapp size={17} /> WhatsApp us</a>
      </PageHero>

      {/* contact cards */}
      <section className="relative z-10 -mt-10 sm:-mt-14">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, idx) => (
            <Reveal key={c.title} delay={idx * 80}>
              <a href={c.href} target={c.external ? '_blank' : undefined} rel={c.external ? 'noopener noreferrer' : undefined} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-gold">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-gold transition group-hover:bg-gold group-hover:text-ink"><c.icon size={22} /></span>
                <h3 className="mt-5 text-base font-semibold text-ink">{c.title}</h3>
                <div className="mt-2 flex-1 space-y-0.5">
                  {c.lines.map((l) => <p key={l} className="break-words text-sm text-stone-600">{l}</p>)}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold-dark">{c.cta} <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* form + side */}
      <section className="section bg-cream">
        <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="card p-6 sm:p-10">
            <span className="eyebrow">Send a message</span>
            <h2 className="h-display mt-3 text-3xl text-ink sm:text-4xl">How can we help?</h2>
            <p className="mt-2 text-sm text-stone-600">Send us a message and our store team will call you back, usually within a few hours during store hours.</p>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6" role="status">
                <p className="flex items-center gap-2 font-semibold text-emerald-800"><CheckCircle2 size={18} /> Thanks {form.name.trim().split(' ')[0]}, your message has reached us</p>
                <p className="mt-1 text-sm text-emerald-700">We will call you on {formatPhone(form.phone)} soon. Need it faster? Message us on WhatsApp.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={waLink(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn !py-2 bg-[#25D366] text-white hover:bg-[#1fb857]"><FaWhatsapp size={16} /> Also send on WhatsApp</a>
                  <button onClick={() => { setSent(false); setForm(empty); }} className="btn-outline-dark !py-2">Send another message</button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
                <div>
                  <label className="label" htmlFor="c-name">Your name *</label>
                  <input id="c-name" name="name" value={form.name} onChange={onChange} className={`field ${errors.name ? 'field-error' : ''}`} placeholder="Full name" autoComplete="name" />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="c-phone">Mobile number *</label>
                  <input id="c-phone" name="phone" value={form.phone} onChange={onChange} inputMode="numeric" className={`field ${errors.phone ? 'field-error' : ''}`} placeholder="10-digit mobile" autoComplete="tel-national" />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="c-email">Email (optional)</label>
                  <input id="c-email" name="email" type="email" value={form.email} onChange={onChange} className={`field ${errors.email ? 'field-error' : ''}`} placeholder="you@example.com" autoComplete="email" />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="c-topic">Topic</label>
                  <select id="c-topic" name="topic" value={form.topic} onChange={onChange} className="field">
                    {topics.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="c-msg">Message *</label>
                  <textarea id="c-msg" name="message" value={form.message} onChange={onChange} rows={5} maxLength={1000} className={`field resize-none ${errors.message ? 'field-error' : ''}`} placeholder="E.g. iPhone 13 screen cracked, touch still works. How much and how long?" />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>
                {/* Hidden from people; bots that fill it are ignored by the server. */}
                <input type="text" name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                {serverError && <p className="sm:col-span-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{serverError}</p>}
                <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" disabled={sending} className="btn-gold">{sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} {sending ? 'Sending…' : 'Send message'}</button>
                  <p className="text-xs text-stone-500">Prefer a formal repair ticket? <Link to="/createrequest" className="font-semibold text-gold-dark underline-offset-2 hover:underline">Book a repair</Link></p>
                </div>
              </form>
            )}
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={100} className="relative overflow-hidden rounded-3xl bg-ink">
              <img src={storefront} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-br from-ink/50 via-ink/85 to-ink" />
              <div className="relative p-6 text-white sm:p-8">
                <p className="h-display text-2xl">Open all week.</p>
                <p className="mt-1 text-sm text-white/60">Walk in any time during store hours.</p>
                <p className="mt-6 text-xs uppercase tracking-[0.25em] text-gold-light">Store hours</p>
                <div className="mt-3 space-y-2 text-sm">
                  {BRAND.hours.map((h) => (
                    <p key={h.day} className="flex gap-3"><Clock size={15} className="mt-0.5 shrink-0 text-gold" /><span className="w-32 shrink-0">{h.day}</span><span className="font-medium">{h.time}</span></p>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={160} className="grid grid-cols-2 gap-4">
              <Link to="/createrequest" className="group rounded-3xl bg-ink p-6 text-white transition hover:bg-ink-700">
                <Wrench className="text-gold" size={22} />
                <p className="mt-4 font-semibold">Book a repair</p>
                <p className="mt-1 text-xs text-white/60">Get a tracking ID instantly</p>
              </Link>
              <Link to="/createrequest?tab=track" className="group rounded-3xl bg-gold p-6 text-ink transition hover:bg-gold-light">
                <Search size={22} />
                <p className="mt-4 font-semibold">Track a repair</p>
                <p className="mt-1 text-xs text-ink/70">Live status, any time</p>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* map */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="container-x">
          <SectionHeading eyebrow="Find us" title={<>Right by <span className="gold-text">Paradise Circle</span></>} subtitle={`${BRAND.address.line1}, ${BRAND.address.line2}, ${BRAND.address.line3}`} />
          <Reveal className="mt-10 grid overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-black/5 lg:grid-cols-[1fr_22rem]">
            <iframe title="Map to AZ's Mobile Nation" src={BRAND.mapEmbed} className="h-80 w-full sm:h-[26rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="relative hidden lg:block">
              <img src={counter} alt="Friendly service at the counter" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
              <div className="absolute bottom-0 p-6">
                <p className="h-display text-xl italic text-white">“Walk in with a problem. Walk out with a smile.”</p>
                <a href={BRAND.mapLink} target="_blank" rel="noopener noreferrer" className="btn-gold mt-4 !py-2"><MapPin size={15} /> Directions</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
