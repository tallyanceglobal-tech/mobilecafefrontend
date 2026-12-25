import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, ChevronDown, Smartphone, Tablet, Laptop, Watch, Headphones, Clock, ShieldCheck,
  BadgeCheck, Truck, MessageCircle,
} from 'lucide-react';
import { Reveal, SectionHeading, PageHero, QuoteBand, CtaBand } from '../components/ui';
import { BRAND, waLink } from '../config';

import repairHands from '../assets/img/repair_hands.webp';
import macbookIpad from '../assets/img/macbook_ipad.webp';
import ipad from '../assets/img/ipad.webp';
import laptops from '../assets/img/laptops.webp';
import watch from '../assets/img/watch.webp';
import airpods from '../assets/img/airpods.webp';
import headphones from '../assets/img/headphones.webp';
import samsung from '../assets/img/samsung.webp';
import cameras from '../assets/img/cameras.webp';
import solder from '../assets/img/solder.webp';
import circuit from '../assets/img/circuit.webp';

const categories = [
  {
    id: 'mobile', icon: Smartphone, name: 'Mobile Phones', img: repairHands, alt: 'Technician repairing a smartphone',
    lead: 'From a cracked screen to a phone that will not switch on, we repair iPhone, Samsung, OnePlus, Xiaomi, Vivo, Oppo, Realme, Pixel and more.',
    repairs: ['Screen & display replacement', 'Battery replacement', 'Charging port & power issues', 'Camera & lens repair', 'Speaker, mic & earpiece', 'Water damage recovery', 'Back glass & housing', 'Board-level / motherboard repair', 'Software, updates & data'],
    time: 'Most in 30–60 minutes',
  },
  {
    id: 'tablets', icon: Tablet, name: 'Tablets', img: ipad, alt: 'Tablet with stylus on a desk',
    lead: 'Android tablets for work, study and entertainment, back to full health without the long wait.',
    repairs: ['Screen & touch replacement', 'Battery replacement', 'Charging issues', 'Camera repair', 'Speaker & audio', 'Water damage'],
    time: 'Same day to 1–2 days',
  },
  {
    id: 'ipads', icon: Tablet, name: 'iPads', img: macbookIpad, alt: 'iPad and MacBook on a desk',
    lead: 'iPad, iPad Air, iPad mini and iPad Pro repairs handled with the precision Apple devices demand.',
    repairs: ['Glass & display replacement', 'Battery replacement', 'Charging port', 'Camera repair', 'Logic board diagnosis', 'Speaker & audio'],
    time: 'Same day to 1–2 days',
  },
  {
    id: 'macbooks', icon: Laptop, name: 'MacBooks & Laptops', img: laptops, alt: 'Laptops on a work table',
    lead: 'MacBook and Windows laptop care, from slow machines and dead batteries to damaged screens and keyboards.',
    repairs: ['Screen replacement', 'Battery replacement', 'Keyboard & trackpad', 'Charging & power faults', 'OS install, updates & speed-up', 'Data backup & transfer'],
    time: 'Typically 2–3 days',
  },
  {
    id: 'smartwatch', icon: Watch, name: 'Smartwatches', img: watch, alt: 'Smartwatch',
    lead: 'Apple Watch, Galaxy Watch and other wearables: small devices that need very steady hands.',
    repairs: ['Screen replacement', 'Battery replacement', 'Strap & band replacement', 'Sensor issues', 'Water damage', 'Speaker issues'],
    time: 'Same day to 1–2 days',
  },
  {
    id: 'accessories', icon: Headphones, name: 'Phones & Accessories', img: airpods, alt: 'Earbuds and headphones',
    lead: 'Buy, upgrade and accessorize. The latest smartphones plus original accessories that protect and power your devices.',
    repairs: ['Latest smartphones', 'Chargers & fast-charging adapters', 'Cables & power banks', 'Cases, covers & tempered glass', 'Earbuds, headphones & speakers', 'Upgrade help & data transfer'],
    time: 'Walk in any time we are open',
  },
];

const faqs = [
  { q: 'Do I need an appointment?', a: 'No. You can walk in during store hours, or book online so we are ready for you. Online booking also gives you a tracking ID.' },
  { q: 'How long does a repair take?', a: 'Most phone repairs such as screens and batteries take 30–60 minutes. Tablets, iPads and smartwatches are usually same day to 1–2 days, and laptops typically 2–3 days. We confirm the time after checking your device.' },
  { q: 'Will I know the price before the repair?', a: 'Yes. We check the device, explain the problem and share the cost first. Work starts only after you approve.' },
  { q: 'What parts do you use?', a: 'Genuine or high-grade tested parts. If there is more than one option, we explain the difference so you can choose.' },
  { q: 'Is my data safe?', a: 'Yes. Most repairs do not touch your data at all. We never open your personal files, and we recommend a backup before any major repair.' },
  { q: 'How do I track my repair?', a: 'Every online booking gets a tracking ID like AZM-XXXXXXXX. Enter it on the Track Repair page any time to see live status.' },
  { q: 'Do you offer a warranty?', a: 'Yes, repairs come with our service warranty. Ask at the counter for the warranty terms of your specific repair.' },
];

const perks = [
  { icon: Clock, title: '30–60 min', text: 'for most phone repairs' },
  { icon: ShieldCheck, title: 'Genuine parts', text: 'quality-tested components' },
  { icon: BadgeCheck, title: 'Warranty', text: 'on every repair' },
  { icon: Truck, title: 'Live tracking', text: 'from booking to pickup' },
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto mt-12 max-w-3xl divide-y divide-black/5 overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-black/5">
      {faqs.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded={open === i}>
            <span className="text-sm font-semibold text-ink sm:text-base">{f.q}</span>
            <ChevronDown size={18} className={`shrink-0 text-gold-dark transition ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <p className="min-h-0 overflow-hidden px-6 text-sm leading-relaxed text-stone-600">
              <span className="block pb-5">{f.a}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Services() {
  const { hash } = useLocation();
  const [active, setActive] = useState('mobile');

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }, [hash]);

  useEffect(() => {
    const els = categories.map((c) => document.getElementById(c.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={<>Expert care for <span className="gold-text">every device</span> you own</>}
        subtitle="Phones, tablets, iPads, MacBooks, smartwatches, plus new phones and original accessories. All brands, one destination."
        image={solder}
      >
        <Link to="/createrequest" className="btn-gold">Book a Repair <ArrowRight size={16} /></Link>
        <a href={waLink('Hi, I would like a quote for a repair.')} target="_blank" rel="noopener noreferrer" className="btn-outline-light"><MessageCircle size={16} /> Get a quote on WhatsApp</a>
      </PageHero>

      {/* perks strip */}
      <section className="bg-gold">
        <div className="container-x grid grid-cols-2 gap-4 py-6 lg:grid-cols-4">
          {perks.map((p) => (
            <div key={p.title} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-gold"><p.icon size={18} /></span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-ink">{p.title}</p>
                <p className="text-xs text-ink/70">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* sticky category nav */}
      <div className="sticky top-16 z-30 border-b border-black/5 bg-cream/90 backdrop-blur-md sm:top-20">
        <div className="container-x no-scrollbar flex gap-2 overflow-x-auto py-3">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className={`chip shrink-0 border px-4 py-2 text-xs transition sm:text-sm ${active === c.id ? 'border-ink bg-ink text-gold-light' : 'border-black/10 bg-white text-ink-700 hover:border-gold'}`}>
              <c.icon size={14} /> {c.name}
            </a>
          ))}
        </div>
      </div>

      {/* categories */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="container-x space-y-16 sm:space-y-24">
          {categories.map((c, idx) => (
            <div key={c.id} id={c.id} className="scroll-mt-36 sm:scroll-mt-40">
              <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${idx % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <Reveal className="group relative overflow-hidden rounded-[2rem] shadow-soft">
                  <img src={c.img} alt={c.alt} className="img-zoom h-72 w-full object-cover sm:h-96" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <span className="chip absolute bottom-5 left-5 bg-white/95 text-ink"><Clock size={13} className="text-gold-dark" /> {c.time}</span>
                </Reveal>
                <Reveal delay={100}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-gold"><c.icon size={22} /></span>
                  <h2 className="h-display mt-5 text-3xl text-ink sm:text-4xl">{c.name}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">{c.lead}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {c.repairs.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-ink-700">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold-dark" /> {r}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {c.id === 'accessories' ? (
                      <a href={waLink('Hi, I would like to check availability of a phone / accessory.')} target="_blank" rel="noopener noreferrer" className="btn-dark"><MessageCircle size={16} /> Check availability</a>
                    ) : (
                      <Link to="/createrequest" className="btn-dark">Book {c.name.toLowerCase()} repair <ArrowRight size={16} /></Link>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      <QuoteBand image={circuit} quote="The best repair is the one you never think about again." by={BRAND.name} />

      {/* brands */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} eyebrow="Brands we service" title={<>If it is mobile, <span className="gold-text">we know it.</span></>} subtitle="Our technicians work on every major brand every day, so your device is never the first of its kind they have seen." />
            <Reveal className="mt-8 flex flex-wrap gap-2">
              {['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Redmi', 'Poco', 'Vivo', 'iQOO', 'Oppo', 'Realme', 'Google Pixel', 'Motorola', 'Nothing', 'Nokia', 'Huawei', 'Asus', 'Sony', 'Lenovo', 'HP', 'Dell'].map((b) => (
                <span key={b} className="chip border border-black/10 bg-cream px-4 py-2 text-sm text-ink-700">{b}</span>
              ))}
            </Reveal>
          </div>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <img src={samsung} alt="Samsung Galaxy phone" className="h-56 w-full rounded-3xl object-cover shadow-soft sm:h-72" loading="lazy" />
            <img src={cameras} alt="Phone cameras close up" className="mt-10 h-56 w-full rounded-3xl object-cover shadow-soft sm:h-72" loading="lazy" />
            <img src={headphones} alt="Premium headphones" className="col-span-2 h-40 w-full rounded-3xl object-cover shadow-soft sm:h-48" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading eyebrow="Good questions" title={<>Before you <span className="gold-text">ask</span></>} subtitle="The things customers ask us most. Anything else? We are a call or WhatsApp away." />
          <Faq />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
