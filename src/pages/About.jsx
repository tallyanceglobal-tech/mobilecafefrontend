import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, HeartHandshake, ShieldCheck, Gem, Users, Sparkles, CheckCircle2 } from 'lucide-react';
import { Reveal, SectionHeading, PageHero, QuoteBand, CtaBand } from '../components/ui';
import { BRAND } from '../config';

import storefront from '../assets/img/storefront.webp';
import shopShelves from '../assets/img/shop_shelves.webp';
import shopWorkbench from '../assets/img/shop_workbench.webp';
import shopInterior from '../assets/img/shop_interior.webp';
import solder from '../assets/img/solder.webp';
import boardTools from '../assets/img/board_tools.webp';
import counter from '../assets/img/counter.webp';
import macdesk from '../assets/img/macdesk.webp';

const stats = [
  { value: '500+', label: 'Happy customers' },
  { value: '1000+', label: 'Devices repaired' },
  { value: '10+', label: 'Years combined expertise' },
  { value: '15+', label: 'Brands serviced' },
];

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We tell you what is actually wrong, and what it actually costs. If it is not worth fixing, we will say so.' },
  { icon: Gem, title: 'Craftsmanship', text: 'Precision tools, clean workbenches and quality parts. We take pride in repairs nobody can spot.' },
  { icon: HeartHandshake, title: 'Care', text: 'Every device belongs to someone who depends on it. We never forget that.' },
  { icon: Users, title: 'Community', text: 'We are your neighbourhood store first. Relationships matter more than transactions.' },
];

const promise = [
  'Transparent quote before any work begins',
  'Genuine or high-grade tested parts',
  'Most repairs completed in 30–60 minutes',
  'Service warranty on every repair',
  'Live tracking with your own tracking ID',
  'Your data and privacy fully respected',
];

const gallery = [
  { src: shopInterior, alt: 'Inside the AZ\u2019s Mobile Nation store', cls: 'sm:col-span-2 sm:row-span-2' },
  { src: solder, alt: 'Board-level soldering work', cls: '' },
  { src: shopWorkbench, alt: 'Our repair workbench', cls: '' },
  { src: boardTools, alt: 'Precision tools on a circuit board', cls: '' },
  { src: shopShelves, alt: 'Accessories wall in the store', cls: '' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Built on trust.<br /><span className="gold-text">Powered by skill.</span></>}
        subtitle={`${BRAND.name} began as a neighbourhood mobile store near Paradise Circle and grew into Secunderabad's one-stop destination for repairs, new devices and accessories.`}
        image={shopInterior}
      >
        <Link to="/createrequest" className="btn-gold">Book a Repair <ArrowRight size={16} /></Link>
        <Link to="/services" className="btn-outline-light">Our services</Link>
      </PageHero>

      {/* Story */}
      <section className="section bg-cream">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <img src={storefront} alt="AZ's Mobile Nation storefront" className="mx-auto h-[26rem] w-full max-w-sm rounded-[2rem] object-cover shadow-soft sm:h-[32rem] lg:max-w-none" loading="lazy" />
            <div className="absolute -bottom-6 left-4 right-4 mx-auto max-w-xs rounded-2xl bg-ink p-5 text-white shadow-2xl sm:left-auto sm:right-[-1rem]">
              <p className="font-display text-3xl font-bold text-gold">Since 2020</p>
              <p className="mt-1 text-sm text-white/70">Serving Secunderabad from Chandralok Complex</p>
            </div>
          </Reveal>
          <div className="mt-6 lg:mt-0">
            <SectionHeading
              center={false}
              eyebrow="Our story"
              title={<>From a single counter to a <span className="gold-text">mobile nation</span></>}
            />
            <Reveal className="mt-6 space-y-4 text-sm leading-relaxed text-stone-600 sm:text-base">
              <p>
                It started with a simple idea: people deserve repairs that are fast, fairly priced and done right the first time.
                Our founders brought more than ten years of combined hands-on experience to a small store at Chandralok Complex,
                and word spread one fixed phone at a time.
              </p>
              <p>
                Today, {BRAND.name} brings everything mobile under one roof. We repair phones, tablets, iPads, MacBooks and
                smartwatches across every major brand, sell the latest smartphones and stock original accessories. One store, all brands, one destination.
              </p>
              <p>
                The name changed. The way we work did not: honest advice, skilled hands and the respect your device deserves.
              </p>
            </Reveal>
            <Reveal className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-4 text-center shadow-soft ring-1 ring-black/5">
                  <p className="font-display text-2xl font-bold text-ink sm:text-3xl">{s.value}</p>
                  <p className="mt-1 text-[11px] font-medium leading-tight text-stone-500">{s.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-white">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: 'Our mission', text: 'To make expert device care simple, honest and fast for everyone in Secunderabad, so nobody has to settle for a slow, overpriced or careless repair.', img: counter },
            { icon: Eye, title: 'Our vision', text: 'To be the first name people think of for anything mobile: the store that fixes it, sells it, upgrades it and accessorizes it, across every brand.', img: macdesk },
          ].map((m, idx) => (
            <Reveal key={m.title} delay={idx * 120}>
              <div className="group relative h-full overflow-hidden rounded-[2rem] bg-ink p-8 sm:p-10">
                <img src={m.img} alt="" aria-hidden="true" className="img-zoom absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-ink/60" />
                <div className="relative">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-ink"><m.icon size={22} /></span>
                  <h3 className="h-display mt-6 text-3xl text-white">{m.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">{m.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <QuoteBand
        tone="light"
        quote="We don't just fix phones. We give people back their day."
        by={`The team at ${BRAND.name}`}
      />

      {/* Values */}
      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading eyebrow="What we stand for" title={<>Values you can <span className="gold-text">feel</span> at the counter</>} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 80}>
                <div className="card group h-full p-7 transition hover:-translate-y-1 hover:shadow-gold">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-soft text-gold-dark transition group-hover:bg-gold group-hover:text-ink"><v.icon size={22} /></span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inside the workshop */}
      <section className="section bg-ink">
        <div className="container-x">
          <SectionHeading light eyebrow="Inside the store" title={<>Where the <span className="gold-text">magic</span> happens</>} subtitle="Clean benches, proper tools and parts we trust. Take a look around." />
          <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-4 sm:auto-rows-[13rem] sm:grid-cols-4">
            {gallery.map((g, idx) => (
              <Reveal key={g.alt} delay={idx * 70} className={`group overflow-hidden rounded-3xl ${g.cls} ${idx === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <img src={g.src} alt={g.alt} className="img-zoom h-full w-full object-cover" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promise checklist */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} eyebrow="The AZ's promise" title={<>What you get, <span className="gold-text">every time</span></>} subtitle="Whether it is a new screen guard or a motherboard repair, the standard is the same." />
            <Reveal className="mt-8 grid gap-3 sm:grid-cols-2">
              {promise.map((p) => (
                <div key={p} className="flex items-start gap-3 rounded-2xl bg-cream p-4">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold-dark" />
                  <span className="text-sm font-medium text-ink-700">{p}</span>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal delay={120} className="relative">
            <img src={shopWorkbench} alt="Repair workbench at AZ's Mobile Nation" className="h-80 w-full rounded-[2rem] object-cover shadow-soft sm:h-[28rem]" loading="lazy" />
            <div className="absolute -top-5 left-6 flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-ink shadow-gold">
              <Sparkles size={14} /> All brands. One destination.
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Come see the difference for yourself." />
    </>
  );
}
