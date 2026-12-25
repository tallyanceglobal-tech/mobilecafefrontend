import { useEffect, useState } from 'react';
import axios from 'axios';
import { Quote, Star } from 'lucide-react';
import { ISSUES_API } from '../config';
import { Reveal } from './ui';
import { Stars } from './RatingModal';

const when = (d) => {
  if (!d) return '';
  const days = Math.floor((Date.now() - new Date(d).getTime()) / 86400000);
  if (days < 1) return 'Today';
  if (days < 2) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  return new Date(d).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
};

export default function Testimonials() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let alive = true;
    axios.get(`${ISSUES_API}/testimonials`, { timeout: 12000 })
      .then((r) => alive && Array.isArray(r.data) && setItems(r.data))
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  if (!items.length) return null;

  const avg = items.reduce((a, t) => a + (t.rating || 0), 0) / items.length;
  // Whole rows on desktop: 1-3 as-is, 4-5 → 3, 6+ → 6.
  const shown = items.slice(0, items.length >= 6 ? 6 : Math.min(items.length, 3));

  return (
    <section className="section relative overflow-hidden bg-white" aria-labelledby="reviews-title">
      <div className="absolute left-1/2 top-0 -z-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold-soft/60 blur-3xl" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Customer reviews</span>
          <h2 id="reviews-title" className="h-display mt-3 text-3xl text-ink sm:text-4xl lg:text-5xl">
            Straight from <span className="gold-text">our customers</span>
          </h2>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-ink px-4 py-2 text-white shadow-soft">
            <span className="font-display text-2xl font-bold text-gold">{avg.toFixed(1)}</span>
            <Stars value={Math.round(avg)} size={15} />
            <span className="text-xs text-white/60">{items.length} verified repair{items.length > 1 ? 's' : ''}</span>
          </div>
        </Reveal>

        <div className={`no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 ${shown.length === 1 ? 'sm:mx-auto sm:max-w-md sm:grid-cols-1' : shown.length === 2 ? 'sm:mx-auto sm:max-w-3xl sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {shown.map((t, i) => (
            <Reveal key={`${t.name}-${t.date}-${i}`} delay={i * 80} className="w-[85%] shrink-0 snap-center sm:w-auto">
              <figure className="group relative flex h-full flex-col rounded-3xl border border-black/5 bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft">
                <Quote size={40} className="absolute right-5 top-5 fill-gold/15 text-gold/30 transition group-hover:text-gold/50" />
                <Stars value={t.rating} size={17} />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">
                  {t.comment ? `“${t.comment}”` : (
                    <span className="flex items-center gap-1.5 text-stone-500"><Star size={14} className="fill-gold text-gold" /> Rated {t.rating} out of 5{t.device ? ` for a ${t.device} repair` : ''}.</span>
                  )}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-black/5 pt-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-display text-base font-bold text-gold">
                    {(t.name || 'C').charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-ink">{t.name || 'Customer'}</span>
                    <span className="block truncate text-xs text-stone-500">{[t.device, when(t.date)].filter(Boolean).join(' · ')}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
