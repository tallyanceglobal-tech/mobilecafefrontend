import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Wrench, Search, Clock, ShieldCheck, BadgeCheck, Phone, MessageCircle } from 'lucide-react';
import NewIssueForm from './newissuepage';
import TrackRepair from './trackingpage';
import { BRAND, telLink, waLink, formatPhone } from '../config';
import shopWorkbench from '../assets/img/shop_workbench.webp';

export default function SelectionWrapper({ onShowToast }) {
  const [params, setParams] = useSearchParams();
  const trackParam = (params.get('track') || '').toUpperCase();
  const wantsTrack = Boolean(trackParam) || params.get('tab') === 'track';
  const [tab, setTab] = useState(wantsTrack ? 'track' : 'new');

  useEffect(() => {
    setTab(wantsTrack ? 'track' : 'new');
  }, [wantsTrack]);

  const switchTab = (t) => {
    setTab(t);
    setParams(t === 'track' ? { tab: 'track' } : {}, { replace: true });
  };

  const openTracking = (id) => setParams({ track: id });

  return (
    <section className="relative min-h-screen bg-cream pb-16">
      <div className="relative isolate overflow-hidden bg-ink pt-28 pb-28 sm:pt-36 sm:pb-32">
        <img src={shopWorkbench} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 to-ink" />
        <div className="container-x text-center">
          <span className="eyebrow eyebrow-light">Repair desk</span>
          <h1 className="h-display mt-4 text-4xl text-white sm:text-5xl">
            {tab === 'track' ? <>Track your <span className="gold-text">repair</span></> : <>Book a repair in <span className="gold-text">60 seconds</span></>}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/70 sm:text-base">
            {tab === 'track'
              ? 'Enter the tracking ID from your confirmation to see exactly where your device is.'
              : 'Tell us about your device. You get a tracking ID instantly and we call you to confirm.'}
          </p>
        </div>
      </div>

      <div className="container-x relative z-10 -mt-20 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="card overflow-hidden">
          <div className="grid grid-cols-2 border-b border-black/5 p-2" role="tablist">
            {[
              { key: 'new', label: 'Book a repair', icon: Wrench },
              { key: 'track', label: 'Track a repair', icon: Search },
            ].map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => switchTab(t.key)}
                className={`flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition ${tab === t.key ? 'bg-ink text-gold-light' : 'text-stone-500 hover:text-ink'}`}
              >
                <t.icon size={16} /> {t.label}
              </button>
            ))}
          </div>
          <div className="p-5 sm:p-8">
            {tab === 'new'
              ? <NewIssueForm onShowToast={onShowToast} onTrack={openTracking} />
              : <TrackRepair key={trackParam} initialId={trackParam} onShowToast={onShowToast} />}
          </div>
        </div>

        <aside className="space-y-4">
          {[
            { icon: Clock, title: 'Quick turnaround', text: 'Most repairs done in 30–60 minutes.' },
            { icon: ShieldCheck, title: 'Genuine parts', text: 'Original or high-grade tested components.' },
            { icon: BadgeCheck, title: 'Service warranty', text: 'Every repair is backed by our warranty.' },
          ].map((c) => (
            <div key={c.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-black/5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold-dark"><c.icon size={20} /></span>
              <div>
                <p className="text-sm font-semibold text-ink">{c.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-stone-600">{c.text}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl bg-ink p-6 text-white">
            <p className="text-sm font-semibold">Prefer to talk?</p>
            <p className="mt-1 text-xs text-white/60">Our store team is happy to help.</p>
            <div className="mt-4 grid gap-2">
              <a href={telLink()} className="btn-gold !py-2.5"><Phone size={15} /> {formatPhone(BRAND.primaryPhone)}</a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-light !py-2.5"><MessageCircle size={15} /> WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
