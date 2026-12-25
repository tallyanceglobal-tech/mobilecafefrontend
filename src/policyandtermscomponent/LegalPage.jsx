import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, FileText } from 'lucide-react';
import { BRAND, telLink, formatPhone } from '../config';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/**
 * sections: [{ title, intro?, points?: string[], outro? }]
 */
export default function LegalPage({ eyebrow, title, summary, updated, sections, other }) {
  const ids = sections.map((s) => slug(s.title));
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-25% 0px -65% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pt-32 pb-14 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
        <div className="absolute -left-32 -top-20 -z-10 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
        <div className="container-x">
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h1 className="h-display mt-4 text-4xl text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">{summary}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">
            <FileText size={13} className="text-gold" /> Last updated: {updated}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
          {/* contents */}
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">On this page</p>
            <nav className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:border-l lg:border-black/10 lg:pb-0" aria-label="Sections">
              {sections.map((s, i) => {
                const id = ids[i];
                const on = active === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={go(id)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-xs transition lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:px-4 lg:py-2 lg:text-sm ${
                      on ? 'border-ink bg-ink text-gold-light lg:border-gold lg:bg-transparent lg:font-semibold lg:text-ink' : 'border-black/10 text-stone-500 hover:text-ink lg:border-transparent'
                    }`}
                  >
                    <span className="mr-2 tabular-nums text-stone-400">{String(i + 1).padStart(2, '0')}</span>{s.title}
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* content */}
          <div className="min-w-0 max-w-3xl">
            {sections.map((s, i) => (
              <article key={ids[i]} id={ids[i]} className="scroll-mt-28 border-b border-black/5 py-8 first:pt-0 last:border-0">
                <h2 className="flex items-baseline gap-3 text-xl font-semibold text-ink sm:text-2xl">
                  <span className="text-sm font-medium tabular-nums text-gold-dark">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                {s.intro && <p className="mt-3 text-[15px] leading-relaxed text-stone-600">{s.intro}</p>}
                {s.points && (
                  <ul className="mt-3 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-stone-600">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.outro && <p className="mt-3 text-[15px] leading-relaxed text-stone-600">{s.outro}</p>}
              </article>
            ))}

            <div className="mt-6 grid gap-4 rounded-3xl bg-ink p-6 text-white sm:grid-cols-3 sm:p-8">
              <div className="sm:col-span-3">
                <p className="h-display text-2xl">Questions about this page?</p>
                <p className="mt-1 text-sm text-white/60">Reach the {BRAND.name} team directly.</p>
              </div>
              <a href={`mailto:${BRAND.email}`} className="flex items-start gap-3 text-sm text-white/80 hover:text-gold-light"><Mail size={17} className="mt-0.5 shrink-0 text-gold" /><span className="break-all">{BRAND.email}</span></a>
              <a href={telLink()} className="flex items-start gap-3 text-sm text-white/80 hover:text-gold-light"><Phone size={17} className="mt-0.5 shrink-0 text-gold" />{BRAND.phones.map(formatPhone).join(' · ')}</a>
              <p className="flex items-start gap-3 text-sm text-white/80"><MapPin size={17} className="mt-0.5 shrink-0 text-gold" />{BRAND.address.line1}, {BRAND.address.line2}</p>
            </div>

            {other && (
              <Link to={other.to} className="group mt-6 flex items-center justify-between rounded-2xl border border-black/10 p-5 transition hover:border-gold">
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-stone-400">Also read</span>
                  <span className="mt-1 block font-semibold text-ink">{other.label}</span>
                </span>
                <ArrowRight size={18} className="text-gold-dark transition group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
