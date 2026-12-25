import { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, Loader2, ClipboardCheck, Wrench, Truck, PackageCheck, AlertCircle, Phone, Star } from 'lucide-react';
import RatingModal, { Stars } from '../components/RatingModal';
import { ISSUES_API, BRAND, telLink, formatPhone } from '../config';

const stages = [
  { key: 'Pending', label: 'Received', icon: ClipboardCheck, text: 'Your request is in. A technician will pick it up shortly.' },
  { key: 'In Progress', label: 'Repairing', icon: Wrench, text: 'A technician is working on your device right now.' },
  { key: 'In Journey', label: 'Almost there', icon: Truck, text: 'Repair done. Final checks, and on its way back to you.' },
  { key: 'Completed', label: 'Ready', icon: PackageCheck, text: 'All done! Your device is ready.' },
];

export default function TrackRepair({ initialId = '', onShowToast }) {
  const [id, setId] = useState(initialId);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [rateOpen, setRateOpen] = useState(false);

  const lookup = async (value) => {
    const v = (value ?? id).trim().toUpperCase();
    if (!v) { onShowToast?.('Enter your tracking ID', 'error'); return; }
    setLoading(true); setNotFound(false); setData(null);
    try {
      const res = await axios.get(`${ISSUES_API}/${encodeURIComponent(v)}`, { timeout: 15000 });
      setData(res.data);
      const seenKey = `azmn_rate_prompt_${res.data.trackingId}`;
      if (res.data.status === 'Completed' && res.data.rating == null && !sessionStorage.getItem(seenKey)) {
        sessionStorage.setItem(seenKey, '1');
        setTimeout(() => setRateOpen(true), 900);
      }
    } catch (err) {
      if (err.response?.status === 404) setNotFound(true);
      else onShowToast?.('Could not reach the server. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) { setId(initialId); lookup(initialId); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialId]);

  const current = data ? Math.max(0, stages.findIndex((s) => s.key === data.status)) : 0;

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); lookup(); }} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            value={id}
            onChange={(e) => setId(e.target.value.toUpperCase())}
            placeholder="AZM-XXXXXXXX"
            className="field !pl-11 font-mono tracking-wider"
            aria-label="Tracking ID"
            autoCapitalize="characters"
          />
        </div>
        <button disabled={loading} className="btn-dark sm:!px-8">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />} Track
        </button>
      </form>

      {notFound && (
        <div className="mt-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 animate-fadeUp">
          <AlertCircle size={20} className="shrink-0" />
          <div>
            <p className="font-semibold">We could not find that tracking ID.</p>
            <p className="mt-1">Check it matches your confirmation (for example AZM-7K2QX9PD), or call us on{' '}
              <a href={telLink()} className="font-semibold underline">{formatPhone(BRAND.primaryPhone)}</a>.</p>
          </div>
        </div>
      )}

      {data && (
        <div className="mt-8 animate-fadeUp">
          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-gold-light">Tracking ID</p>
              <p className="mt-1 font-mono text-xl font-bold tracking-wider text-gold">{data.trackingId}</p>
              <p className="mt-1 text-sm text-white/70">{data.name ? `${data.name} · ` : ''}{data.mobileBrand} {data.mobileModel}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs uppercase tracking-[0.25em] text-white/50">Progress</p>
              <p className="font-display text-4xl font-bold text-white">{data.progress ?? 0}%</p>
            </div>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream-300">
            <div className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold transition-all duration-700" style={{ width: `${data.progress ?? 0}%` }} />
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-4">
            {stages.map((s, i) => {
              const done = i < current || data.status === 'Completed';
              const now = i === current && data.status !== 'Completed';
              return (
                <li key={s.key} className={`rounded-2xl p-4 ring-1 transition ${now ? 'bg-gold-soft ring-gold' : done ? 'bg-white ring-emerald-200' : 'bg-white ring-black/5 opacity-60'}`}>
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${now ? 'bg-gold text-ink' : done ? 'bg-emerald-500 text-white' : 'bg-cream-200 text-stone-400'}`}>
                    <s.icon size={18} />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-ink">{s.label}</p>
                  {now && <p className="mt-1 text-xs leading-relaxed text-stone-600">{s.text}</p>}
                </li>
              );
            })}
          </ol>

          {data.status === 'Completed' && (
            data.rating != null ? (
              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-gold/30 bg-gold-soft/60 p-4">
                <div>
                  <p className="text-sm font-semibold text-ink">Thanks for rating us!</p>
                  <p className="text-xs text-stone-600">You rated this repair {data.rating} out of 5.</p>
                </div>
                <Stars value={data.rating} size={18} />
              </div>
            ) : (
              <button onClick={() => setRateOpen(true)} className="group mt-6 flex w-full items-center justify-between gap-4 rounded-2xl bg-ink p-4 text-left text-white transition hover:bg-ink/90">
                <span>
                  <span className="block text-sm font-semibold">Your device is ready. How did we do?</span>
                  <span className="block text-xs text-white/60">Rate your experience in 10 seconds.</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-ink transition group-hover:scale-105">
                  <Star size={13} className="fill-ink" /> Rate now
                </span>
              </button>
            )
          )}

          <div className="mt-6 grid gap-3 rounded-2xl bg-cream p-5 text-sm sm:grid-cols-3">
            <p><span className="block text-xs text-stone-500">Problem</span><span className="font-medium text-ink">{data.issueType}</span></p>
            <p><span className="block text-xs text-stone-500">Booked on</span><span className="font-medium text-ink">{data.createdDate ? new Date(data.createdDate).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'}</span></p>
            <p><span className="block text-xs text-stone-500">Questions?</span><a href={telLink()} className="inline-flex items-center gap-1 font-medium text-gold-dark"><Phone size={13} /> {formatPhone(BRAND.primaryPhone)}</a></p>
          </div>
        </div>
      )}

      {rateOpen && data && (
        <RatingModal
          issue={data}
          onClose={() => setRateOpen(false)}
          onRated={(r) => setData((d) => ({ ...d, rating: r }))}
        />
      )}
    </div>
  );
}
