import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Smartphone, CheckCircle2, Loader2, Truck, AlertTriangle, ChevronLeft, ChevronRight, RefreshCw,
  Phone, Mail, MapPin, LogOut, Lock, Eye, EyeOff, X, MessageCircle, ExternalLink,
} from 'lucide-react';
import logo from '../assets/img/logo.webp';
import { API_BASE, ISSUES_API, BRAND } from '../config';

const PAGE_SIZE = 10;
const KEY_STORE = 'azmn_portal_key';
const STATUS_OPTIONS = ['Pending', 'In Progress', 'In Journey', 'Completed'];
const STATUS_STYLE = {
  Pending: { chip: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500', bar: 'bg-amber-500', icon: AlertTriangle },
  'In Progress': { chip: 'bg-sky-100 text-sky-800', dot: 'bg-sky-500', bar: 'bg-sky-500', icon: Loader2 },
  'In Journey': { chip: 'bg-violet-100 text-violet-800', dot: 'bg-violet-500', bar: 'bg-violet-500', icon: Truck },
  Completed: { chip: 'bg-emerald-100 text-emerald-800', dot: 'bg-emerald-500', bar: 'bg-emerald-500', icon: CheckCircle2 },
};

const fmtDate = (d) => (d ? new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');
const waCustomer = (phone, text) => `https://wa.me/91${String(phone).replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(text)}`;

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  return now;
}

function Login({ onLogin }) {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!pw) return;
    setBusy(true); setErr('');
    try {
      const res = await fetch(`${ISSUES_API}/portal/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }),
      });
      if (res.ok) onLogin(pw);
      else setErr(res.status === 401 ? 'Incorrect password' : 'Login failed. Try again.');
    } catch {
      setErr(`Cannot reach the server (${API_BASE}).`);
    } finally { setBusy(false); }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-ink bg-grid px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <img src={logo} alt="" className="mx-auto h-16 w-16 rounded-full ring-2 ring-gold" />
        <h1 className="mt-4 text-center font-display text-2xl font-bold text-ink">{BRAND.name}</h1>
        <p className="mt-1 text-center text-sm text-stone-500">Service Requests Portal</p>
        <label className="label mt-8" htmlFor="pw">Staff password</label>
        <div className="relative">
          <Lock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input id="pw" type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} className="field !px-11" autoFocus autoComplete="current-password" />
          <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-ink" aria-label={show ? 'Hide password' : 'Show password'}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {err && <p className="mt-2 text-xs text-red-600">{err}</p>}
        <button disabled={busy || !pw} className="btn-dark mt-6 w-full">{busy ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />} Sign in</button>
        <Link to="/" className="mt-4 block text-center text-xs text-stone-500 hover:text-gold-dark">← Back to website</Link>
      </form>
    </div>
  );
}

function StatusSelect({ value, saving, onChange }) {
  const st = STATUS_STYLE[value] || STATUS_STYLE.Pending;
  return (
    <div className="relative inline-flex items-center">
      <span className={`pointer-events-none absolute left-3 h-1.5 w-1.5 rounded-full ${st.dot}`} />
      <select
        value={value || "Pending"}
        disabled={saving}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => e.stopPropagation()}
        className={`appearance-none rounded-full py-1.5 pl-6 pr-7 text-xs font-semibold outline-none ${st.chip} ${saving ? 'cursor-wait opacity-60' : 'cursor-pointer'}`}
      >
        {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      {saving ? <Loader2 size={12} className="absolute right-2 animate-spin" /> : <ChevronRight size={12} className="pointer-events-none absolute right-2 rotate-90 opacity-60" />}
    </div>
  );
}

function Detail({ issue, onClose, onStatus, saving }) {
  if (!issue) return null;
  const st = STATUS_STYLE[issue.status] || STATUS_STYLE.Pending;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <aside className="h-full w-full max-w-md overflow-y-auto bg-white shadow-2xl animate-fadeUp" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 flex items-center justify-between border-b border-black/5 bg-white px-6 py-4">
          <div>
            <p className="font-mono text-sm font-bold text-ink">{issue.trackingId}</p>
            <p className="text-xs text-stone-500">{fmtDate(issue.createdDate)}</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-cream" aria-label="Close"><X size={18} /></button>
        </div>
        <div className="space-y-6 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Status</p>
            <div className="mt-2 flex items-center gap-3">
              <StatusSelect value={issue.status} saving={saving} onChange={(s) => onStatus(issue, s)} />
              <span className="text-sm text-stone-500">{issue.progress ?? 0}%</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream-200"><div className={`h-full ${st.bar}`} style={{ width: `${issue.progress ?? 0}%` }} /></div>
          </div>
          <div className="rounded-2xl bg-cream p-4">
            <p className="text-base font-semibold text-ink">{issue.name}</p>
            <div className="mt-3 space-y-2 text-sm text-ink-700">
              <a href={`tel:+91${issue.phone}`} className="flex items-center gap-2 hover:text-gold-dark"><Phone size={14} /> {issue.phone}</a>
              {issue.email && <a href={`mailto:${issue.email}`} className="flex items-center gap-2 break-all hover:text-gold-dark"><Mail size={14} /> {issue.email}</a>}
              {issue.address && <p className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" /> {issue.address}</p>}
            </div>
            <a
              href={waCustomer(issue.phone, `Hi ${issue.name?.split(' ')[0] || ''}, this is ${BRAND.name} about your repair ${issue.trackingId}.`)}
              target="_blank" rel="noopener noreferrer"
              className="btn mt-4 w-full !py-2 bg-[#25D366] text-white hover:bg-[#1fb857]"
            >
              <MessageCircle size={15} /> WhatsApp customer
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <p><span className="block text-xs text-stone-400">Brand</span><span className="font-medium text-ink">{issue.mobileBrand}</span></p>
            <p><span className="block text-xs text-stone-400">Model</span><span className="font-medium text-ink">{issue.mobileModel}</span></p>
            <p className="col-span-2"><span className="block text-xs text-stone-400">Problem</span><span className="font-medium text-ink">{issue.issueType}</span></p>
            {issue.customIssue && <p className="col-span-2"><span className="block text-xs text-stone-400">Customer notes</span><span className="text-ink-700">{issue.customIssue}</span></p>}
          </div>
          <a href={`/createrequest?track=${issue.trackingId}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:underline">
            Open customer tracking page <ExternalLink size={12} />
          </a>
        </div>
      </aside>
    </div>
  );
}

export default function ServiceRequestsPortal() {
  const [key, setKey] = useState(() => sessionStorage.getItem(KEY_STORE) || '');
  const now = useClock();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [savingId, setSavingId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => { document.title = `Portal · ${BRAND.name}`; }, []);

  const logout = useCallback(() => { sessionStorage.removeItem(KEY_STORE); setKey(''); setIssues([]); }, []);
  const login = (pw) => { sessionStorage.setItem(KEY_STORE, pw); setKey(pw); };

  const load = useCallback(async () => {
    if (!key) return;
    setLoading(true); setError('');
    try {
      const res = await fetch(ISSUES_API, { headers: { 'X-Portal-Key': key } });
      if (res.status === 401) { logout(); return; }
      if (!res.ok) throw new Error();
      const data = await res.json();
      setIssues(Array.isArray(data) ? data.map((d) => ({ ...d, status: d.status || "Pending", progress: d.progress ?? 0 })) : []);
    } catch {
      setError(`Couldn't load service requests. Is the backend running at ${API_BASE}?`);
    } finally { setLoading(false); }
  }, [key, logout]);

  useEffect(() => { load(); }, [load]);

  const changeStatus = async (issue, status) => {
    if (status === issue.status) return;
    const prev = issues;
    setIssues((list) => list.map((i) => (i.id === issue.id ? { ...i, status } : i)));
    setSavingId(issue.id);
    try {
      const res = await fetch(`${ISSUES_API}/${issue.id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Portal-Key': key },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) { logout(); return; }
      if (!res.ok) throw new Error();
      const updated = await res.json();
      setIssues((list) => list.map((i) => (i.id === issue.id ? updated : i)));
    } catch {
      setIssues(prev);
      setError('Status update failed. Please try again.');
    } finally { setSavingId(null); }
  };

  const stats = useMemo(() => ({
    total: issues.length,
    pending: issues.filter((i) => i.status === 'Pending').length,
    active: issues.filter((i) => i.status === 'In Progress' || i.status === 'In Journey').length,
    done: issues.filter((i) => i.status === 'Completed').length,
  }), [issues]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return issues.filter((i) => {
      if (filter !== 'ALL' && i.status !== filter) return false;
      if (!q) return true;
      return `${i.name} ${i.trackingId} ${i.phone} ${i.email || ''} ${i.mobileBrand} ${i.mobileModel} ${i.issueType}`.toLowerCase().includes(q);
    });
  }, [issues, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const selected = issues.find((i) => i.id === selectedId) || null;

  if (!key) return <Login onLogin={login} />;

  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img src={logo} alt="" className="h-10 w-10 shrink-0 rounded-full ring-2 ring-gold/60" />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-bold text-white sm:text-lg">{BRAND.name}</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">Service Requests</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={load} className="btn-outline-light !px-3 !py-2 text-xs" aria-label="Refresh"><RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> <span className="hidden sm:inline">Refresh</span></button>
            <button onClick={logout} className="btn-outline-light !px-3 !py-2 text-xs" aria-label="Sign out"><LogOut size={14} /> <span className="hidden sm:inline">Sign out</span></button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col justify-between gap-2 rounded-3xl bg-gradient-to-r from-ink to-ink-600 p-6 text-white sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-2xl font-bold">{greeting} 👋</p>
            <p className="mt-1 text-sm text-white/60">{now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <p className="text-sm text-white/70"><span className="font-semibold text-gold">{stats.pending}</span> waiting · <span className="font-semibold text-gold">{stats.active}</span> in progress</p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { label: 'Total requests', value: stats.total, icon: Smartphone, tone: 'bg-ink text-gold' },
            { label: 'Pending', value: stats.pending, icon: AlertTriangle, tone: 'bg-amber-100 text-amber-700' },
            { label: 'In progress', value: stats.active, icon: Truck, tone: 'bg-violet-100 text-violet-700' },
            { label: 'Completed', value: stats.done, icon: CheckCircle2, tone: 'bg-emerald-100 text-emerald-700' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">{s.label}</span>
                <span className={`grid h-8 w-8 place-items-center rounded-lg ${s.tone}`}><s.icon size={15} /></span>
              </div>
              <p className="mt-2 font-display text-3xl font-bold text-ink">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search name, phone, tracking ID…" className="field !py-2.5 !pl-10" />
          </div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-xl bg-white p-1 ring-1 ring-black/5">
            {['ALL', ...STATUS_OPTIONS].map((s) => (
              <button key={s} onClick={() => { setFilter(s); setPage(1); }} className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition ${filter === s ? 'bg-ink text-gold-light' : 'text-stone-500 hover:text-ink'}`}>
                {s === 'ALL' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>

        {error && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-black/5">
          {loading && !issues.length ? (
            <div className="grid place-items-center py-20"><Loader2 size={26} className="animate-spin text-stone-400" /></div>
          ) : rows.length === 0 ? (
            <div className="py-20 text-center">
              <Smartphone size={30} className="mx-auto text-stone-300" />
              <p className="mt-3 text-sm font-semibold text-ink">No service requests found</p>
              <p className="mt-1 text-xs text-stone-500">{issues.length ? 'Try a different search or filter.' : 'New repair requests from the website will appear here.'}</p>
            </div>
          ) : (
            <>
              {/* cards on phones */}
              <ul className="divide-y divide-black/5 md:hidden">
                {rows.map((i) => (
                  <li key={i.id} className="cursor-pointer p-4 active:bg-cream" onClick={() => setSelectedId(i.id)}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{i.name}</p>
                        <p className="font-mono text-[11px] text-stone-500">{i.trackingId}</p>
                      </div>
                      <StatusSelect value={i.status} saving={savingId === i.id} onChange={(s) => changeStatus(i, s)} />
                    </div>
                    <p className="mt-2 text-xs text-ink-700">{i.mobileBrand} {i.mobileModel} · {i.issueType}</p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-stone-400">
                      <span className="flex items-center gap-1"><Phone size={11} /> {i.phone}</span>
                      <span>{fmtDate(i.createdDate)}</span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* table on tablets/desktop */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-black/5 bg-cream/60 text-[11px] uppercase tracking-wider text-stone-400">
                    <tr>{['Tracking ID', 'Customer', 'Device', 'Problem', 'Progress', 'Status', 'Submitted'].map((h) => <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {rows.map((i) => {
                      const st = STATUS_STYLE[i.status] || STATUS_STYLE.Pending;
                      return (
                        <tr key={i.id} className="cursor-pointer transition hover:bg-cream/60" onClick={() => setSelectedId(i.id)}>
                          <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-bold text-ink">{i.trackingId}</td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-ink">{i.name}</p>
                            <p className="flex items-center gap-1 text-xs text-stone-400"><Phone size={10} /> {i.phone}</p>
                          </td>
                          <td className="px-4 py-3 text-ink-700"><p>{i.mobileBrand}</p><p className="text-xs text-stone-400">{i.mobileModel}</p></td>
                          <td className="max-w-[14rem] px-4 py-3 text-ink-700">
                            <p className="truncate">{i.issueType}</p>
                            {i.customIssue && <p className="truncate text-xs text-stone-400">{i.customIssue}</p>}
                          </td>
                          <td className="min-w-[7rem] px-4 py-3">
                            <div className="h-1.5 overflow-hidden rounded-full bg-cream-200"><div className={`h-full ${st.bar}`} style={{ width: `${i.progress ?? 0}%` }} /></div>
                            <p className="mt-1 text-[11px] font-semibold text-stone-400">{i.progress ?? 0}%</p>
                          </td>
                          <td className="px-4 py-3"><StatusSelect value={i.status} saving={savingId === i.id} onChange={(s) => changeStatus(i, s)} /></td>
                          <td className="whitespace-nowrap px-4 py-3 text-xs text-stone-400">{fmtDate(i.createdDate)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {filtered.length > 0 && (
            <div className="flex flex-col items-center justify-between gap-3 border-t border-black/5 px-4 py-3 sm:flex-row">
              <p className="text-xs text-stone-500">
                Showing <strong className="text-ink">{(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)}</strong> of <strong className="text-ink">{filtered.length}</strong>
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setPage(safePage - 1)} disabled={safePage === 1} className="btn-outline-dark !px-3 !py-1.5 text-xs"><ChevronLeft size={14} /> Prev</button>
                <span className="min-w-[3.5rem] text-center text-xs font-semibold text-stone-500">{safePage} / {totalPages}</span>
                <button onClick={() => setPage(safePage + 1)} disabled={safePage === totalPages} className="btn-outline-dark !px-3 !py-1.5 text-xs">Next <ChevronRight size={14} /></button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Detail issue={selected} onClose={() => setSelectedId(null)} onStatus={changeStatus} saving={selected && savingId === selected.id} />
    </div>
  );
}
