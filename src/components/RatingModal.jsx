import { useEffect, useState } from 'react';
import axios from 'axios';
import { Star, X, Loader2, Check, Sparkles } from 'lucide-react';
import { ISSUES_API, BRAND } from '../config';

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'];
const TAGS = ['Quick turnaround', 'Friendly staff', 'Fair price', 'Works like new', 'Clear updates'];

export function Stars({ value, size = 16, className = '' }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} className={n <= value ? 'fill-gold text-gold' : 'fill-transparent text-stone-300'} />
      ))}
    </span>
  );
}

export default function RatingModal({ issue, onClose, onRated }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const shown = hover || rating;

  const addTag = (t) => {
    if (comment.includes(t)) return;
    setComment((c) => (c.trim() ? `${c.trim().replace(/[.,]$/, '')}, ${t.toLowerCase()}` : t).slice(0, 500));
  };

  const submit = async () => {
    if (!rating) { setError('Tap a star to rate.'); return; }
    setSending(true); setError('');
    try {
      await axios.post(`${ISSUES_API}/${encodeURIComponent(issue.trackingId)}/feedback`, { rating, comment: comment.trim() }, { timeout: 15000 });
      setDone(true);
      onRated?.(rating);
    } catch (err) {
      setError(err.response?.data?.message || (typeof err.response?.data === 'string' && err.response.data) || 'Could not send your rating. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm animate-fadeIn sm:items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="rate-title">
      <div className="relative w-full max-w-md overflow-hidden rounded-t-3xl bg-white shadow-2xl animate-fadeUp sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white" aria-label="Close">
          <X size={16} />
        </button>

        <div className="relative bg-ink px-6 pb-6 pt-7 text-center text-white">
          <div className="absolute inset-x-0 -bottom-10 mx-auto h-24 w-56 rounded-full bg-gold/25 blur-3xl" />
          <span className="relative mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gold text-ink">
            {done ? <Check size={22} strokeWidth={3} /> : <Sparkles size={22} />}
          </span>
          <h2 id="rate-title" className="h-display relative mt-3 text-2xl">{done ? 'Thank you!' : 'How did we do?'}</h2>
          <p className="relative mt-1 text-xs text-white/60">
            {done ? 'Your review helps other customers choose with confidence.' : `${issue.mobileBrand || ''} ${issue.mobileModel || ''} · ${issue.trackingId}`.trim()}
          </p>
        </div>

        {done ? (
          <div className="px-6 py-6 text-center">
            <Stars value={rating} size={26} className="justify-center" />
            {comment.trim() && <p className="mx-auto mt-3 max-w-xs text-sm italic text-stone-600">“{comment.trim()}”</p>}
            <button onClick={onClose} className="btn-dark mt-6 w-full">Done</button>
          </div>
        ) : (
          <div className="px-6 pb-6 pt-5">
            <div className="flex justify-center gap-1.5" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onMouseEnter={() => setHover(n)}
                  onClick={() => { setRating(n); setError(''); }}
                  className="rounded-lg p-1 transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                  aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  aria-pressed={rating === n}
                >
                  <Star size={34} className={`transition ${n <= shown ? 'fill-gold text-gold drop-shadow-[0_2px_6px_rgba(212,167,58,0.45)]' : 'fill-transparent text-stone-300'}`} />
                </button>
              ))}
            </div>
            <p className={`mt-1 h-5 text-center text-sm font-semibold ${shown ? 'text-gold-dark' : 'text-stone-400'}`}>{shown ? LABELS[shown] : 'Tap to rate'}</p>

            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {TAGS.map((t) => (
                <button key={t} type="button" onClick={() => addTag(t)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] transition ${comment.includes(t) || comment.toLowerCase().includes(t.toLowerCase()) ? 'border-gold bg-gold-soft text-ink' : 'border-black/10 text-stone-600 hover:border-gold'}`}>
                  {t}
                </button>
              ))}
            </div>

            <div className="relative mt-4">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value.slice(0, 500))}
                rows={3}
                placeholder="Tell others about your experience (optional)"
                className="field resize-none !py-3 text-sm"
                aria-label="Comment"
              />
              <span className="pointer-events-none absolute bottom-2 right-3 text-[10px] text-stone-400">{comment.length}/500</span>
            </div>

            {error && <p className="mt-2 text-center text-xs font-medium text-red-600">{error}</p>}

            <button onClick={submit} disabled={sending} className="btn-gold mt-4 w-full">
              {sending ? <Loader2 size={16} className="animate-spin" /> : <Star size={16} className="fill-ink" />} Submit rating
            </button>
            <p className="mt-3 text-center text-[11px] text-stone-400">Your first name and review may appear on the {BRAND.name} website.</p>
          </div>
        )}
      </div>
    </div>
  );
}
