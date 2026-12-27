import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Clock, ShieldCheck, BadgeCheck, Search, Wrench, ShoppingBag,
  Smartphone, Headphones, Sparkles, Cpu, BatteryCharging, Camera, Droplets, PlugZap, MonitorSmartphone,
  ClipboardCheck, Stethoscope, PackageCheck, Store, Building2, MapPin, Phone, MessageCircle,
  Eye, Lock, Receipt, Award, Boxes,
} from 'lucide-react';
import { Reveal, SectionHeading, QuoteBand, CtaBand } from '../components/ui';
import Testimonials from '../components/Testimonials';
import SocialLinks from '../components/SocialLinks';
import { FaWhatsapp } from 'react-icons/fa6';
import { BRAND, telLink, waLink, formatPhone } from '../config';

import shopInterior from '../assets/img/shop_interior.webp';
import shopShelves from '../assets/img/shop_shelves.webp';
import shopWorkbench from '../assets/img/shop_workbench.webp';
import storefront from '../assets/img/storefront.webp';
import repairHands from '../assets/img/repair_hands.webp';
import iphones from '../assets/img/iphones.webp';
import goldPhone from '../assets/img/gold_phone.webp';
import airpods from '../assets/img/airpods.webp';
import circuit from '../assets/img/circuit.webp';
import counterTablet from '../assets/img/counter_tablet.webp';
import boardTools from '../assets/img/board_tools.webp';

const heroSlides = [
  { src: shopInterior, alt: "Inside AZ's Mobile Cafe" },
  { src: shopWorkbench, alt: 'Repair workbench' },
  { src: repairHands, alt: 'Technician repairing a phone' },
  { src: shopShelves, alt: 'Phones and accessories on display' },
];

const brands = ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Redmi', 'Vivo', 'Oppo', 'Realme', 'Google Pixel', 'Motorola', 'Nothing', 'iQOO', 'Poco', 'Nokia', 'Huawei', 'Asus'];

const pillars = [
  { icon: Wrench, title: 'Repair', text: 'Screens, batteries, charging, cameras, water damage and board-level faults, fixed by specialists.', img: repairHands, to: '/services#mobile' },
  { icon: Smartphone, title: 'Buy', text: 'The latest smartphones from the brands you love, with honest advice on what suits you.', img: iphones, to: '/services#accessories' },
  { icon: Sparkles, title: 'Upgrade', text: 'Ready for something new? We help you move up and move your data safely.', img: goldPhone, to: '/services#accessories' },
  { icon: Headphones, title: 'Accessorize', text: 'Original chargers, cables, cases, audio and protection that actually last.', img: airpods, to: '/services#accessories' },
];

const repairs = [
  { icon: MonitorSmartphone, name: 'Screen & glass replacement', time: '30–60 min' },
  { icon: BatteryCharging, name: 'Battery replacement', time: '30–45 min' },
  { icon: PlugZap, name: 'Charging port & power issues', time: 'Same day' },
  { icon: Camera, name: 'Camera, speaker & mic', time: 'Same day' },
  { icon: Droplets, name: 'Water damage recovery', time: 'Diagnosis first' },
  { icon: Cpu, name: 'Software, updates & data', time: 'Same day' },
];

const steps = [
  { icon: ClipboardCheck, title: 'Book in a minute', text: 'Tell us your device and the problem online, or simply walk in.' },
  { icon: Stethoscope, title: 'Honest diagnosis', text: 'A technician checks the device and explains the fix and the cost first.' },
  { icon: Wrench, title: 'Expert repair', text: 'Quality parts, careful hands, most jobs finished within the hour.' },
  { icon: PackageCheck, title: 'Track & collect', text: 'Follow every stage live with your tracking ID until it is back in your hand.' },
];

const reasons = [
  { icon: Clock, title: 'Fast turnaround', text: 'Most repairs completed in 30–60 minutes, many while you wait.' },
  { icon: ShieldCheck, title: 'Genuine & quality parts', text: 'Original or high-grade tested components, never cheap shortcuts.' },
  { icon: BadgeCheck, title: 'Skilled technicians', text: 'Years of hands-on experience across every major brand.' },
  { icon: Award, title: 'Warranty on repairs', text: 'Every repair is backed by our service warranty for peace of mind.' },
  { icon: Eye, title: 'Live repair tracking', text: 'A tracking ID for every job, so you always know where things stand.' },
  { icon: Lock, title: 'Your data, respected', text: 'Your photos, chats and accounts stay private. Always.' },
];

const stats = [
  { value: '500+', label: 'Happy customers' },
  { value: '1000+', label: 'Devices repaired' },
  { value: '10+', label: 'Years of combined expertise' },
  { value: '30–60', label: 'Minutes for most repairs' },
];

const promises = [
  { icon: Receipt, quote: 'You will know the price before we pick up a screwdriver.', title: 'Quote first, always' },
  { icon: ShieldCheck, quote: 'We fit parts we would trust in our own phones.', title: 'Quality you can feel' },
  { icon: Lock, quote: 'Your device holds your life. We handle it that way.', title: 'Privacy by habit' },
];

// Full-width background photos that slowly cross-fade behind the hero text.
function HeroBackdrop() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        {heroSlides.map((b, idx) => (
          <img
            key={b.src}
            src={b.src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1800ms] ease-out ${idx === i ? 'scale-105 opacity-100' : 'scale-100 opacity-0'}`}
            loading={idx === 0 ? 'eager' : 'lazy'}
            fetchpriority={idx === 0 ? 'high' : 'auto'}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      <div className="absolute bottom-6 right-6 z-10 hidden gap-2 sm:flex">
        {heroSlides.map((b, idx) => (
          <button key={b.src} onClick={() => setI(idx)} aria-label={`Show photo ${idx + 1}: ${b.alt}`} className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-8 bg-gold' : 'w-3 bg-white/40 hover:bg-white/70'}`} />
        ))}
      </div>
    </>
  );
}

function QuickTrack() {
  const [id, setId] = useState('');
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    const v = id.trim().toUpperCase();
    navigate(v ? `/createrequest?track=${encodeURIComponent(v)}` : '/createrequest?tab=track');
  };
  return (
    <form onSubmit={submit} className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 pl-4 backdrop-blur">
      <Search size={16} className="shrink-0 text-gold-light" />
      <input
        value={id}
        onChange={(e) => setId(e.target.value.toUpperCase())}
        placeholder="Track repair · AZM-XXXXXXXX"
        className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
        aria-label="Tracking ID"
      />
      <button className="btn-gold !px-4 !py-2 text-xs sm:text-sm">Track</button>
    </form>
  );
}

export default function Home() {
  return (
    <>
      {/* 1 ─ HERO */}
      <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-ink pt-24 pb-16 sm:pt-28 lg:min-h-[94vh]">
        <HeroBackdrop />
        <div className="container-x">
          <div className="max-w-2xl animate-fadeUp">
            <span className="chip border border-gold/30 bg-ink/40 text-gold-light backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Near Paradise Circle · Open 7 days
            </span>
            <h1 className="h-display mt-6 text-[2.6rem] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-[4.4rem]">
              <span className="sr-only">AZ&apos;s Mobile Cafe: </span>Every brand.<br />Every fix.<br /><span className="gold-text">One destination.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/80 sm:text-lg">
              Phones, tablets, MacBooks and smartwatches repaired by expert technicians with genuine parts,
              plus the latest devices and accessories, all under one roof.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/createrequest" className="btn-gold">Book a Repair <ArrowRight size={16} /></Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-light backdrop-blur"><FaWhatsapp size={17} /> Chat on WhatsApp</a>
            </div>
            <div className="mt-6 max-w-lg"><QuickTrack /></div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/75 sm:text-sm">
              <span className="flex items-center gap-2"><Clock size={16} className="text-gold" /> Most repairs in 30–60 min</span>
              <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-gold" /> Genuine parts</span>
              <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-gold" /> Warranty on repairs</span>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">Follow &amp; reach us</span>
              <SocialLinks size={38} />
            </div>
          </div>
        </div>
      </section>

      {/* 2 ─ BRANDS MARQUEE */}
      <section className="border-y border-gold/15 bg-ink-800 py-5" aria-label="Brands we service">
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 pr-12">
            {[...brands, ...brands].map((b, i) => (
              <span key={i} className="flex items-center gap-12 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
                {b} <span className="text-gold/60">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3 ─ FOUR PILLARS (new) */}
      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading
            eyebrow="One store, four reasons to visit"
            title={<>Repair. Buy. Upgrade. <span className="gold-text">Accessorize.</span></>}
            subtitle="Whatever your phone needs, from a cracked screen to a brand new model, you will find it at AZ's Mobile Cafe."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 90}>
                <Link to={p.to} className="group relative block h-[22rem] overflow-hidden rounded-3xl bg-ink shadow-soft">
                  <img src={p.img} alt={`${p.title} at AZ's Mobile Cafe`} className="img-zoom absolute inset-0 h-full w-full object-cover opacity-75" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold text-ink"><p.icon size={20} /></span>
                    <h3 className="h-display mt-4 text-2xl text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{p.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold-light">
                      Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 ─ QUOTE BAND #1 (new) */}
      <QuoteBand
        image={circuit}
        quote="Your phone carries your whole world. We repair it like we know that."
        by="The AZ's Mobile Cafe promise"
      />

      {/* 5 ─ WHY CHOOSE US */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="grid grid-cols-5 gap-4">
              <img src={storefront} alt="AZ's Mobile Cafe storefront" className="col-span-2 h-full max-h-[30rem] w-full rounded-3xl object-cover shadow-soft" loading="lazy" />
              <div className="col-span-3 flex flex-col gap-4">
                <img src={shopShelves} alt="Inside the AZ's Mobile Cafe store" className="h-48 w-full rounded-3xl object-cover shadow-soft sm:h-60" loading="lazy" />
                <div className="flex flex-1 flex-col justify-center rounded-3xl bg-ink p-6 text-white">
                  <p className="font-display text-5xl font-bold text-gold">10+</p>
                  <p className="mt-1 text-sm text-white/70">years of combined repair expertise, now under one name.</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              center={false}
              eyebrow="Why customers trust us"
              title={<>Small details. <span className="gold-text">Serious craft.</span></>}
              subtitle="A good repair is invisible: your phone simply works again. Here is what goes into making that happen every single time."
            />
            <div className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              {reasons.map((r, idx) => (
                <Reveal key={r.title} delay={idx * 60} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold-dark"><r.icon size={20} /></span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{r.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">{r.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6 ─ COMMON REPAIRS (new) */}
      <section className="section relative overflow-hidden bg-ink">
        <img src={boardTools} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-10" loading="lazy" />
        <div className="container-x relative">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              light
              center={false}
              eyebrow="Popular repairs"
              title={<>Fixed today, <span className="gold-text">not someday.</span></>}
              subtitle="Typical turnaround for the jobs we do most. Exact time and price are confirmed after a quick check of your device."
            />
            <Link to="/services" className="btn-outline-light shrink-0">All services <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repairs.map((r, idx) => (
              <Reveal key={r.name} delay={idx * 60}>
                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-gold/50 hover:bg-white/[0.06]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-ink"><r.icon size={22} /></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">{r.name}</h3>
                    <p className="mt-0.5 text-xs text-white/50">All major brands</p>
                  </div>
                  <span className="chip shrink-0 bg-gold/15 text-gold-light">{r.time}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 ─ HOW IT WORKS */}
      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading
            eyebrow="How it works"
            title={<>From cracked to <span className="gold-text">perfect</span> in four steps</>}
            subtitle="No confusion, no surprises. You will always know what is happening with your device."
          />
          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent lg:block" />
            {steps.map((s, idx) => (
              <Reveal key={s.title} delay={idx * 100} className="relative text-center">
                <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-ink text-gold ring-8 ring-cream">
                  <s.icon size={24} />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-gold text-[11px] font-bold text-ink">{idx + 1}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-stone-600">{s.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/createrequest" className="btn-dark">Start a repair request <ArrowRight size={16} /></Link>
            <Link to="/createrequest?tab=track" className="btn-outline-dark"><Search size={16} /> I have a tracking ID</Link>
          </Reveal>
        </div>
      </section>

      {/* 8 ─ STATS */}
      <section className="bg-gold py-12 sm:py-14">
        <div className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((s, idx) => (
            <Reveal key={s.label} delay={idx * 80}>
              <p className="font-display text-4xl font-bold text-ink sm:text-5xl">{s.value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-ink/70 sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9 ─ FOR RETAILERS & BUSINESSES (new, merchants) */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[2rem] bg-ink lg:grid-cols-2">
            <div className="relative min-h-[18rem] lg:min-h-full">
              <img src={counterTablet} alt="Business partner at a retail counter" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink" />
              <blockquote className="absolute bottom-6 left-6 right-6 lg:hidden">
                <p className="h-display text-xl italic text-white">“Your customers trust you. You can trust us with their devices.”</p>
              </blockquote>
            </div>
            <div className="p-8 sm:p-12 lg:p-14">
              <span className="eyebrow eyebrow-light">For retailers & businesses</span>
              <h2 className="h-display mt-4 text-3xl text-white sm:text-4xl">Grow with a repair partner who has your back.</h2>
              <p className="mt-4 hidden text-lg italic text-gold-light lg:block font-display">“Your customers trust you. You can trust us with their devices.”</p>
              <div className="mt-8 space-y-6">
                {[
                  { icon: Store, title: 'Mobile shops & retailers', text: 'Send us the repairs you do not handle in-house. Reliable turnaround, fair partner pricing, your customer stays yours.' },
                  { icon: Building2, title: 'Offices & teams', text: 'One point of contact for your staff phones, tablets and laptops: diagnosis, repair and accessories.' },
                  { icon: Boxes, title: 'Bulk accessories', text: 'Chargers, cables, cases and protection for your store or your team, sourced through our network.' },
                ].map((b) => (
                  <div key={b.title} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold"><b.icon size={20} /></span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{b.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/60">{b.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href={waLink("Hi AZ's Mobile Cafe, I'd like to discuss a business / retail partnership.")} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  <MessageCircle size={16} /> Talk partnerships
                </a>
                <a href={telLink()} className="btn-outline-light"><Phone size={16} /> {formatPhone(BRAND.primaryPhone)}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 ─ PROMISES (new, quotes) */}
      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading eyebrow="Words we work by" title={<>Three promises, <span className="gold-text">every device</span></>} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {promises.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 100}>
                <figure className="card relative h-full p-8">
                  <span className="absolute right-6 top-4 font-display text-7xl leading-none text-gold/20">”</span>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-gold"><p.icon size={22} /></span>
                  <blockquote className="h-display mt-6 text-xl italic text-ink">“{p.quote}”</blockquote>
                  <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{p.title}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11 ─ VISIT US */}
      <section className="section bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="flex flex-col justify-center">
            <span className="eyebrow">Visit the store</span>
            <h2 className="h-display mt-3 text-3xl text-ink sm:text-4xl">Drop by. We will take a look.</h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">Not sure what is wrong? Bring it in. We will check it and you leave knowing exactly what your device needs.</p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 shrink-0 text-gold-dark" size={20} />
                <p className="text-sm text-ink-700">{BRAND.address.line1}<br />{BRAND.address.line2}<br />{BRAND.address.line3}</p>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-0.5 shrink-0 text-gold-dark" size={20} />
                <div className="text-sm text-ink-700">
                  {BRAND.hours.map((h) => (
                    <p key={h.day} className="flex justify-between gap-6"><span>{h.day}</span><span className="font-medium">{h.time}</span></p>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BRAND.mapLink} target="_blank" rel="noopener noreferrer" className="btn-dark"><MapPin size={16} /> Get directions</a>
              <a href={telLink()} className="btn-outline-dark"><Phone size={16} /> Call the store</a>
            </div>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-3xl shadow-soft ring-1 ring-black/5">
            <iframe title="AZ's Mobile Cafe location" src={BRAND.mapEmbed} className="h-80 w-full sm:h-[28rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>

      <CtaBand />

      {/* 12 ─ TESTIMONIALS (customer ratings, hidden until there are any) */}
      <Testimonials />
    </>
  );
}
