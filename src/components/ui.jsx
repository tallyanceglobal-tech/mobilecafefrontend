import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Quote } from 'lucide-react';
import { telLink, formatPhone, BRAND } from '../config';

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-visible'); return; }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add('is-visible'); io.disconnect(); }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, light = false, center = true, className = '' }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>}
      <h2 className={`h-display mt-3 text-3xl sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-4 text-sm sm:text-base leading-relaxed ${light ? 'text-white/70' : 'text-stone-600'}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, subtitle, image, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-28 pb-16 sm:pt-36 sm:pb-24">
      <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-transparent" />
      <div className="container-x">
        <div className="max-w-2xl animate-fadeUp">
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h1 className="h-display mt-4 text-4xl text-white sm:text-5xl lg:text-6xl">{title}</h1>
          {subtitle && <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{subtitle}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function QuoteBand({ quote, by, image, tone = 'dark' }) {
  const dark = tone === 'dark';
  return (
    <section className={`relative isolate overflow-hidden ${dark ? 'bg-ink' : 'bg-gold-soft'} py-16 sm:py-24`}>
      {image && <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25" loading="lazy" />}
      {dark && <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />}
      <Reveal className="container-x text-center">
        <Quote className={`mx-auto h-10 w-10 ${dark ? 'text-gold' : 'text-gold-dark'}`} strokeWidth={1.5} />
        <blockquote className={`h-display mx-auto mt-6 max-w-4xl text-2xl italic sm:text-4xl lg:text-[2.75rem] ${dark ? 'text-white' : 'text-ink'}`}>
          “{quote}”
        </blockquote>
        {by && <p className={`mt-6 text-xs font-semibold uppercase tracking-[0.3em] ${dark ? 'text-gold-light' : 'text-gold-dark'}`}>{by}</p>}
      </Reveal>
    </section>
  );
}

export function CtaBand({ title = 'Your device deserves expert hands.', subtitle = 'Book online in under a minute, or walk in near Paradise Circle. We will take it from there.' }) {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <Reveal className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 sm:px-12 sm:py-16">
          <div className="absolute inset-0 bg-grid opacity-60" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/25 blur-3xl" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="h-display text-3xl text-white sm:text-4xl">{title}</h2>
              <p className="mt-3 text-sm text-white/70 sm:text-base">{subtitle}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/createrequest" className="btn-gold">Book a Repair <ArrowRight size={16} /></Link>
              <a href={telLink()} className="btn-outline-light"><Phone size={16} /> {formatPhone(BRAND.primaryPhone)}</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
