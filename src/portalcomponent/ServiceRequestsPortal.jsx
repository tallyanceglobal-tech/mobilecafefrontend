import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Wrench, Inbox, PanelLeftClose, ChevronDown, ChevronRight, ChevronLeft, RefreshCw, Globe, Bell, CircleUserRound,
  LogOut, Clock, Search, Download, Eye, EyeOff, X, Phone, Mail, ExternalLink, KeyRound, ShieldCheck,
  Loader2, AlertCircle, CheckCircle2, Info, Star, Server, Smartphone, FileSpreadsheet,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import logo from '../assets/img/logo.webp';
import { API_BASE, ISSUES_API, BRAND, formatPhone } from '../config';
import { SITE_URL } from '../../seo.config.js';
import './portal.css';

const CONTACTS_API = `${API_BASE}/api/contacts`;
const SESSION_STORE = 'azmn_portal_session';
const COLLAPSE_KEY = 'azmn_portal_side';
const LIVE_MS = 30000;
const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 30;

const ISSUE_STATUSES = ['Pending', 'In Progress', 'In Journey', 'Completed'];
const ISSUE_DOT = { Pending: '#f0b429', 'In Progress': '#64a8ec', 'In Journey': '#c39bf0', Completed: '#6fcf73' };
const CONTACT_STATUSES = ['New', 'Contacted', 'Closed'];
const CONTACT_DOT = { New: '#f0b429', Contacted: '#64a8ec', Closed: '#6fcf73' };

const SECTIONS = [
  { id: 'requests', label: 'Service Requests', icon: Wrench },
  { id: 'contacts', label: 'Contact Requests', icon: Inbox },
];

// ── helpers ──────────────────────────────────────────────────────────
const fmtDate = (d) => (d ? new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');
const fmtDay = (d) => (d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—');
const fmtClock = (d) => new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
const shortId = (id = '') => (id.length > 10 ? `${id.slice(0, 4)}…${id.slice(-4)}` : id).toUpperCase();
const initials = (name = '') => name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() || '').join('') || '?';
const digits = (p) => String(p || '').replace(/\D/g, '').slice(-10);
const fmtPhone = (p) => { const d = digits(p); return d.length === 10 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : p || '—'; };
const waTo = (phone, text) => `https://wa.me/91${digits(phone)}?text=${encodeURIComponent(text)}`;
const isToday = (d) => d && new Date(d).toDateString() === new Date().toDateString();

// Ready-made WhatsApp message for the customer, matching the request's current status.
function waUpdate(i) {
  const first = i.name?.trim().split(/\s+/)[0] || 'there';
  const device = `${i.mobileBrand || ''} ${i.mobileModel || ''}`.trim() || 'device';
  const track = `${SITE_URL}/createrequest?track=${i.trackingId}`;
  const byStatus = {
    Pending: [
      `Thank you for choosing ${BRAND.name}! 🙏 Your repair request is registered.`,
      '',
      `*Tracking ID:* ${i.trackingId}`,
      `*Device:* ${device}`,
      `*Problem:* ${i.issueType || '-'}`,
      '',
      'Our technician will call you shortly with an estimate before any work begins.',
    ],
    'In Progress': [
      `Our technician has started working on your *${device}* 🔧`,
      '',
      `*Tracking ID:* ${i.trackingId}`,
      '*Status:* Repair in progress',
      '',
      "We'll message you as soon as it's done.",
    ],
    'In Journey': [
      `Good news! The repair on your *${device}* is done ✅ It is now going through final quality checks.`,
      '',
      `*Tracking ID:* ${i.trackingId}`,
      '*Status:* Final checks',
    ],
    Completed: [
      `Your *${device}* is repaired and ready for pickup! 🎉`,
      '',
      `*Tracking ID:* ${i.trackingId}`,
      '*Status:* Ready',
      '',
      'Please bring this tracking ID when you collect it. After pickup, we would love a quick rating on the tracking page below ⭐',
    ],
  };
  return [
    `Hi ${first},`,
    '',
    ...(byStatus[i.status] || byStatus.Pending),
    '',
    `Track your repair: ${track}`,
    '',
    `— ${BRAND.name}`,
    `📍 ${BRAND.address.line1}, ${BRAND.address.line2}`,
    `📞 ${formatPhone(BRAND.primaryPhone)}`,
  ].join('\n');
}

function readSession() {
  sessionStorage.removeItem('azmn_portal_key');
  try {
    const s = JSON.parse(sessionStorage.getItem(SESSION_STORE) || 'null');
    if (s?.token && new Date(s.expiresAt) > new Date()) return s;
  } catch { /* ignore */ }
  sessionStorage.removeItem(SESSION_STORE);
  return null;
}

function downloadCsv(filename, header, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [header.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function useOutside(ref, active, onOut) {
  useEffect(() => {
    if (!active) return undefined;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) onOut(); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [ref, active, onOut]);
}

// ── small building blocks ───────────────────────────────────────────
function Stars({ value, size = 14 }) {
  return (
    <span className="azp-stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={size} fill={n <= value ? 'currentColor' : 'none'} strokeWidth={1.6} style={{ color: n <= value ? '#d4a73a' : '#c4c8ce' }} />)}
    </span>
  );
}

function PillSelect({ value, options, dots, busy, onChange, label }) {
  return (
    <span className="azp-pill-select" onClick={(e) => e.stopPropagation()}>
      <span className="azp-pill-dot" style={{ background: dots[value] || '#c4c8ce' }} />
      <select value={value} disabled={busy} onChange={(e) => onChange(e.target.value)} aria-label={label}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {busy ? <Loader2 size={13} className="azp-pill-chev azp-spin" /> : <ChevronDown size={14} className="azp-pill-chev" />}
    </span>
  );
}

function Pager({ total, page, size, onPage, onSize }) {
  const pages = Math.max(1, Math.ceil(total / size));
  const from = total ? (page - 1) * size + 1 : 0;
  const to = Math.min(page * size, total);
  return (
    <div className="azp-pager">
      <div className="azp-pager-size">
        Rows per page:
        <select value={size} onChange={(e) => onSize(Number(e.target.value))} aria-label="Rows per page">
          {[10, 25, 50].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      <div className="azp-pager-right">
        <span>{from} - {to} of {total}</span>
        <button type="button" className="azp-pager-btn" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Previous page"><ChevronLeft size={18} /></button>
        <button type="button" className="azp-pager-btn" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="Next page"><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

function StatCard({ label, value, foot, chip, chipUp }) {
  return (
    <div className="azp-stat-card">
      <div className="azp-stat-top">
        <span className="azp-stat-label">{label}</span>
        {chip != null && <span className={`azp-new${chipUp ? ' is-up' : ''}`}>{chip}</span>}
      </div>
      <div className="azp-stat-value">{value}</div>
      {foot && <div className="azp-stat-foot">{foot}</div>}
    </div>
  );
}

function Empty({ icon: Icon, title, sub }) {
  return (
    <div className="azp-empty">
      <Icon size={30} strokeWidth={1.5} />
      <div className="azp-empty-title">{title}</div>
      <div className="azp-empty-sub">{sub}</div>
    </div>
  );
}

function Drawer({ title, sub, onClose, children }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="azp-drawer-backdrop" onClick={onClose}>
      <aside className="azp-drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <div className="azp-drawer-head">
          <div style={{ minWidth: 0, flex: 1 }}>
            <h2>{title}</h2>
            {sub && <div className="azp-panel-sub">{sub}</div>}
          </div>
          <button type="button" className="azp-row-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="azp-drawer-body">{children}</div>
      </aside>
    </div>
  );
}

// ── Sign in ──────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [shake, setShake] = useState(false);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [now, setNow] = useState(Date.now());
  const attempts = useRef(0);
  const inputRef = useRef(null);
  const locked = lockedUntil > now;

  useEffect(() => {
    if (!locked) return undefined;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [locked]);

  const submit = async (e) => {
    e.preventDefault();
    if (!pw || busy || locked) return;
    setBusy(true); setErr('');
    try {
      const res = await fetch(`${ISSUES_API}/portal/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) });
      if (res.ok) { onLogin(await res.json()); return; }
      if (res.status !== 401) { setErr('Sign-in failed. Please try again.'); return; }
      attempts.current += 1;
      setShake(true); setTimeout(() => setShake(false), 400);
      if (attempts.current >= MAX_ATTEMPTS) {
        attempts.current = 0;
        const t = Date.now(); setNow(t); setLockedUntil(t + LOCK_SECONDS * 1000);
        setErr(`Too many attempts. Try again in ${LOCK_SECONDS} seconds.`);
      } else {
        const left = MAX_ATTEMPTS - attempts.current;
        setErr(`That password isn’t recognised. ${left} attempt${left === 1 ? '' : 's'} left.`);
      }
      setPw('');
      inputRef.current?.focus();
    } catch {
      setErr(`Couldn't reach the server (${API_BASE}). Check your connection and try again.`);
    } finally {
      setBusy(false);
    }
  };

  const secondsLeft = Math.max(0, Math.ceil((lockedUntil - now) / 1000));

  return (
    <div className="azp-root azp-login">
      <header className="azp-topbar">
        <div className="azp-brandmark">
          <div className="azp-logo" aria-hidden="true"><img src={logo} alt="" /></div>
          <div className="azp-app-name"><strong>{BRAND.name} Operations</strong><span>Portal</span></div>
        </div>
        <div className="azp-top-right">
          <Link to="/" className="azp-top-link">Website</Link>
        </div>
      </header>
      <main className="azp-lp">
        <header className="azp-lp-head">
          <h1>Sign in to the portal</h1>
          <p>{BRAND.name} operations: repair requests, customer messages and reviews.</p>
        </header>
        <form className={`azp-lp-card${shake ? ' is-shake' : ''}`} onSubmit={submit} noValidate>
          <div className="azp-lp-card-top">
            <h2><KeyRound size={16} aria-hidden="true" /> Staff password</h2>
            <span className="azp-lp-pill">Staff only</span>
          </div>
          <p className="azp-lp-sub">Enter the staff password. It is checked by the server and never stored in this browser.</p>
          <div className="azp-field">
            <label htmlFor="pw">Password</label>
            <div className={`azp-input-wrap${err ? ' has-error' : ''}`}>
              <KeyRound size={16} />
              <input id="pw" ref={inputRef} type={show ? 'text' : 'password'} value={pw} autoFocus autoComplete="current-password" spellCheck={false}
                disabled={busy || locked} aria-invalid={!!err} onChange={(e) => { setPw(e.target.value); if (err && !locked) setErr(''); }} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {err && <span className="azp-field-error" role="alert"><AlertCircle size={14} /> {locked ? `Too many attempts. Try again in ${secondsLeft}s.` : err}</span>}
          </div>
          <div className="azp-lp-actions">
            <button type="submit" className="azp-btn azp-btn--primary azp-lp-btn" disabled={busy || locked || !pw}>
              {busy ? <><Loader2 size={16} className="azp-spin" /> Verifying…</> : 'Sign in'}
            </button>
          </div>
        </form>
        <div className="azp-lp-card azp-lp-note">
          <ShieldCheck size={16} aria-hidden="true" />
          <span>Encrypted 8-hour session with a server-issued token. You are signed out automatically when it expires. After {MAX_ATTEMPTS} wrong tries, sign-in pauses for {LOCK_SECONDS} seconds.</span>
        </div>
      </main>
      <div className="azp-login-copy">© {new Date().getFullYear()} {BRAND.name} · Operations Portal · <Link to="/privacypolicy">Privacy</Link></div>
    </div>
  );
}

// ── Service requests ────────────────────────────────────────────────
function RequestsView({ issues, loading, savingId, onStatus, onOpen, onSyncSheet, syncing }) {
  const [tab, setTab] = useState('ALL');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  const counts = useMemo(() => {
    const c = { ALL: issues.length };
    ISSUE_STATUSES.forEach((s) => { c[s] = issues.filter((i) => i.status === s).length; });
    return c;
  }, [issues]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return issues.filter((i) => (tab === 'ALL' || i.status === tab)
      && (!s || `${i.name} ${i.trackingId} ${i.phone} ${i.email || ''} ${i.mobileBrand} ${i.mobileModel} ${i.issueType}`.toLowerCase().includes(s)));
  }, [issues, tab, q]);

  useEffect(() => { setPage(1); }, [tab, q, size]);
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const safePage = Math.min(page, pages);
  const rows = filtered.slice((safePage - 1) * size, safePage * size);

  const today = issues.filter((i) => isToday(i.createdDate)).length;
  const rated = issues.filter((i) => i.rating != null);
  const avg = rated.length ? (rated.reduce((a, i) => a + i.rating, 0) / rated.length).toFixed(1) : '—';
  const active = counts['In Progress'] + counts['In Journey'];

  const exportCsv = () => downloadCsv(`service-requests-${new Date().toISOString().slice(0, 10)}.csv`,
    ['Tracking ID', 'Name', 'Phone', 'Email', 'Address', 'Brand', 'Model', 'Problem', 'Notes', 'Status', 'Progress %', 'Rating', 'Review', 'Submitted'],
    filtered.map((i) => [i.trackingId, i.name, i.phone, i.email, i.address, i.mobileBrand, i.mobileModel, i.issueType, i.customIssue, i.status, i.progress, i.rating ?? '', i.feedback ?? '', fmtDate(i.createdDate)]));

  return (
    <>
      <div className="azp-stats-grid">
        <StatCard label="Total requests" value={counts.ALL} chip={`+${today} today`} chipUp={today > 0} foot="All repair bookings" />
        <StatCard label="Pending" value={counts.Pending} chip={counts.Pending ? 'Action' : 'Clear'} foot="Waiting for a technician" />
        <StatCard label="In progress" value={active} foot={`${counts['In Progress']} repairing · ${counts['In Journey']} final checks`} />
        <StatCard label="Completed" value={counts.Completed} chip={rated.length ? `${avg} ★` : null} chipUp foot={rated.length ? `${rated.length} customer rating${rated.length === 1 ? '' : 's'}` : 'Ready or handed over'} />
      </div>

      <section className="azp-panel">
        <div className="azp-subtabs" role="tablist" aria-label="Filter by status">
          {['ALL', ...ISSUE_STATUSES].map((s) => (
            <button key={s} type="button" role="tab" aria-selected={tab === s} className={`azp-subtab${tab === s ? ' is-active' : ''}`} onClick={() => setTab(s)}>
              {s === 'ALL' ? 'All requests' : s}<span className="azp-subtab-count">{counts[s]}</span>
            </button>
          ))}
        </div>
        <div className="azp-filter-row">
          <div className="azp-filter-search">
            <Search size={15} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, tracking ID, device…" aria-label="Search service requests" />
          </div>
          {q && <button type="button" className="azp-chip-clear" onClick={() => setQ('')}><X size={14} /> Clear</button>}
          <button type="button" className="azp-export-btn" onClick={onSyncSheet} disabled={syncing || !issues.length} title="Copy every request to the shop's Google Sheet">
            {syncing ? <Loader2 size={15} className="azp-spin" /> : <FileSpreadsheet size={15} />} {syncing ? 'Syncing…' : 'Sync sheet'}
          </button>
          <button type="button" className="azp-export-btn" onClick={exportCsv} disabled={!filtered.length}><Download size={15} /> Export</button>
        </div>

        {loading && !issues.length ? (
          <div className="azp-empty"><Loader2 size={26} className="azp-spin" /></div>
        ) : !rows.length ? (
          <Empty icon={Smartphone} title="No service requests found" sub={issues.length ? 'Try a different search or status.' : 'New repair bookings from the website will appear here.'} />
        ) : (
          <div className="azp-table-wrap">
            <table className="azp-table">
              <thead>
                <tr>{['Tracking ID', 'Customer', 'Device', 'Problem', 'Progress', 'Status', 'Submitted', ''].map((h, n) => <th key={n} className="azp-th">{h}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((i) => (
                  <tr key={i.id} className="azp-row" style={{ cursor: 'pointer' }} onClick={() => onOpen(i.id)}>
                    <td className="azp-td"><span className="azp-mono azp-link">{i.trackingId}</span></td>
                    <td className="azp-td">
                      <div className="azp-merchant-cell">
                        <span className="azp-avatar">{initials(i.name)}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 500 }}>{i.name}{i.rating != null && <span className="azp-badge azp-badge-gold azp-badge-sm" style={{ marginLeft: 6 }}>★ {i.rating}</span>}</div>
                          <div className="azp-cell-sub">{fmtPhone(i.phone)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="azp-td"><div>{i.mobileBrand}</div><div className="azp-cell-sub">{i.mobileModel}</div></td>
                    <td className="azp-td"><div className="azp-trunc" title={i.issueType}>{i.issueType}</div>{i.customIssue && <div className="azp-cell-sub azp-trunc" title={i.customIssue}>{i.customIssue}</div>}</td>
                    <td className="azp-td"><div className="azp-progress"><span style={{ width: `${i.progress ?? 0}%` }} /></div><div className="azp-cell-sub">{i.progress ?? 0}%</div></td>
                    <td className="azp-td"><PillSelect value={i.status} options={ISSUE_STATUSES} dots={ISSUE_DOT} busy={savingId === i.id} onChange={(s) => onStatus(i, s)} label={`Status of ${i.trackingId}`} /></td>
                    <td className="azp-td" style={{ whiteSpace: 'nowrap' }}><div>{fmtDay(i.createdDate)}</div><div className="azp-cell-sub">{i.createdDate ? fmtClock(i.createdDate) : ''}</div></td>
                    <td className="azp-td">
                      <div className="azp-row-actions" onClick={(e) => e.stopPropagation()}>
                        <a className="azp-row-btn success" href={waTo(i.phone, waUpdate(i))} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${i.status} update to customer`} title="Send WhatsApp update"><FaWhatsapp size={15} /></a>
                        <button type="button" className="azp-row-btn" onClick={() => onOpen(i.id)} aria-label="Open details" title="Details"><Eye size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length > 0 && <Pager total={filtered.length} page={safePage} size={size} onPage={setPage} onSize={setSize} />}
      </section>
    </>
  );
}

function RequestDrawer({ issue, saving, visSaving, onStatus, onVisibility, onClose }) {
  return (
    <Drawer title={issue.trackingId} sub={`Submitted ${fmtDate(issue.createdDate)}`} onClose={onClose}>
      <div className="azp-section-title" style={{ marginTop: 14 }}>Status</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <PillSelect value={issue.status} options={ISSUE_STATUSES} dots={ISSUE_DOT} busy={saving} onChange={(s) => onStatus(issue, s)} label="Status" />
        <div className="azp-progress" style={{ flex: 1, width: 'auto' }}><span style={{ width: `${issue.progress ?? 0}%` }} /></div>
        <span className="azp-muted">{issue.progress ?? 0}%</span>
      </div>
      <p className="azp-panel-sub" style={{ marginTop: 6 }}>The customer gets an email on every status change. Tap <strong>Send WhatsApp update</strong> to send the matching message too.</p>

      <div className="azp-actions-row">
        <a className="azp-btn azp-btn--sm azp-btn-wa" href={waTo(issue.phone, waUpdate(issue))} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={15} /> Send WhatsApp update</a>
        <a className="azp-btn azp-btn--sm" href={`tel:+91${digits(issue.phone)}`}><Phone size={14} /> Call</a>
        {issue.email && <a className="azp-btn azp-btn--sm" href={`mailto:${issue.email}`}><Mail size={14} /> Email</a>}
      </div>

      <div className="azp-section-title">Customer</div>
      <dl className="azp-dl">
        <div><dt>Name</dt><dd>{issue.name}</dd></div>
        <div><dt>Phone</dt><dd>{fmtPhone(issue.phone)}</dd></div>
        <div><dt>Email</dt><dd>{issue.email || '—'}</dd></div>
        <div><dt>Address</dt><dd>{issue.address || '—'}</dd></div>
      </dl>

      <div className="azp-section-title">Device</div>
      <dl className="azp-dl">
        <div><dt>Brand / model</dt><dd>{issue.mobileBrand} {issue.mobileModel}</dd></div>
        <div><dt>Problem</dt><dd>{issue.issueType}</dd></div>
        <div><dt>Customer notes</dt><dd>{issue.customIssue || '—'}</dd></div>
      </dl>

      {issue.rating != null && (
        <>
          <div className="azp-section-title">Customer review</div>
          <div className="azp-note" style={{ background: 'var(--azp-gold-tint)' }}>
            <Stars value={issue.rating} size={15} />
            <div style={{ marginTop: 6, fontStyle: issue.feedback ? 'italic' : 'normal', color: issue.feedback ? 'var(--azp-ink)' : 'var(--azp-ink-mute)' }}>
              {issue.feedback ? `“${issue.feedback}”` : 'No comment left.'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 10 }}>
              <span className="azp-muted" style={{ fontSize: 12.5 }}>{issue.feedbackPublished ? 'Shown on the website' : 'Hidden from the website'}{issue.feedbackDate ? ` · ${fmtDay(issue.feedbackDate)}` : ''}</span>
              <button type="button" role="switch" aria-checked={!!issue.feedbackPublished} aria-label="Show this review on the website" disabled={visSaving}
                className={`azp-switch${issue.feedbackPublished ? ' is-on' : ''}`} onClick={() => onVisibility(issue, !issue.feedbackPublished)}><span /></button>
            </div>
          </div>
        </>
      )}

      <a className="azp-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 14, fontSize: 13.5 }} href={`/createrequest?track=${issue.trackingId}`} target="_blank" rel="noopener noreferrer">
        Open customer tracking page <ExternalLink size={13} />
      </a>
    </Drawer>
  );
}

// ── Contact requests ────────────────────────────────────────────────
function ContactsView({ contacts, loading, savingId, onStatus, onOpen }) {
  const [tab, setTab] = useState('ALL');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  const counts = useMemo(() => {
    const c = { ALL: contacts.length };
    CONTACT_STATUSES.forEach((s) => { c[s] = contacts.filter((x) => x.status === s).length; });
    return c;
  }, [contacts]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return contacts.filter((c) => (tab === 'ALL' || c.status === tab)
      && (!s || `${c.name} ${c.phone} ${c.email || ''} ${c.topic} ${c.message}`.toLowerCase().includes(s)));
  }, [contacts, tab, q]);

  useEffect(() => { setPage(1); }, [tab, q, size]);
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const safePage = Math.min(page, pages);
  const rows = filtered.slice((safePage - 1) * size, safePage * size);
  const today = contacts.filter((c) => isToday(c.createdDate)).length;

  const exportCsv = () => downloadCsv(`contact-requests-${new Date().toISOString().slice(0, 10)}.csv`,
    ['Received', 'Name', 'Phone', 'Email', 'Topic', 'Message', 'Status'],
    filtered.map((c) => [fmtDate(c.createdDate), c.name, c.phone, c.email, c.topic, c.message, c.status]));

  return (
    <>
      <div className="azp-stats-grid">
        <StatCard label="Total messages" value={counts.ALL} chip={`+${today} today`} chipUp={today > 0} foot="From the website Contact page" />
        <StatCard label="New" value={counts.New} chip={counts.New ? 'Reply' : 'Clear'} foot="Not answered yet" />
        <StatCard label="Contacted" value={counts.Contacted} foot="Customer was called back" />
        <StatCard label="Closed" value={counts.Closed} foot="Resolved" />
      </div>

      <section className="azp-panel">
        <div className="azp-subtabs" role="tablist" aria-label="Filter by status">
          {['ALL', ...CONTACT_STATUSES].map((s) => (
            <button key={s} type="button" role="tab" aria-selected={tab === s} className={`azp-subtab${tab === s ? ' is-active' : ''}`} onClick={() => setTab(s)}>
              {s === 'ALL' ? 'All messages' : s}<span className="azp-subtab-count">{counts[s]}</span>
            </button>
          ))}
        </div>
        <div className="azp-filter-row">
          <div className="azp-filter-search">
            <Search size={15} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, email, message…" aria-label="Search contact requests" />
          </div>
          {q && <button type="button" className="azp-chip-clear" onClick={() => setQ('')}><X size={14} /> Clear</button>}
          <button type="button" className="azp-export-btn" onClick={exportCsv} disabled={!filtered.length}><Download size={15} /> Export</button>
        </div>

        {loading && !contacts.length ? (
          <div className="azp-empty"><Loader2 size={26} className="azp-spin" /></div>
        ) : !rows.length ? (
          <Empty icon={Inbox} title="No contact requests found" sub={contacts.length ? 'Try a different search or status.' : 'Messages sent from the website Contact page will appear here.'} />
        ) : (
          <div className="azp-table-wrap">
            <table className="azp-table">
              <thead>
                <tr>{['Received', 'Customer', 'Email', 'Topic', 'Message', 'Status', ''].map((h, n) => <th key={n} className="azp-th">{h}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((c) => (
                  <tr key={c.id} className="azp-row" style={{ cursor: 'pointer' }} onClick={() => onOpen(c.id)}>
                    <td className="azp-td" style={{ whiteSpace: 'nowrap' }}><div>{fmtDay(c.createdDate)}</div><div className="azp-cell-sub">{c.createdDate ? fmtClock(c.createdDate) : ''}</div></td>
                    <td className="azp-td">
                      <div className="azp-merchant-cell">
                        <span className="azp-avatar">{initials(c.name)}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 500 }}>{c.name}</div>
                          <div className="azp-cell-sub">{fmtPhone(c.phone)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="azp-td">{c.email ? <span className="azp-trunc" style={{ display: 'block', maxWidth: 200 }}>{c.email}</span> : <span className="azp-muted">—</span>}</td>
                    <td className="azp-td"><span className="azp-badge azp-badge-slate">{c.topic}</span></td>
                    <td className="azp-td"><div className="azp-trunc" title={c.message}>{c.message}</div></td>
                    <td className="azp-td"><PillSelect value={c.status} options={CONTACT_STATUSES} dots={CONTACT_DOT} busy={savingId === c.id} onChange={(s) => onStatus(c, s)} label={`Status of message from ${c.name}`} /></td>
                    <td className="azp-td">
                      <div className="azp-row-actions" onClick={(e) => e.stopPropagation()}>
                        <a className="azp-row-btn success" href={waTo(c.phone, `Hi ${c.name?.split(' ')[0] || ''}, this is ${BRAND.name} replying to your message.`)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><FaWhatsapp size={15} /></a>
                        <a className="azp-row-btn" href={`tel:+91${digits(c.phone)}`} aria-label="Call" title="Call"><Phone size={15} /></a>
                        <button type="button" className="azp-row-btn" onClick={() => onOpen(c.id)} aria-label="Open message" title="Open"><Eye size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length > 0 && <Pager total={filtered.length} page={safePage} size={size} onPage={setPage} onSize={setSize} />}
      </section>
    </>
  );
}

function ContactDrawer({ contact, saving, onStatus, onClose }) {
  const first = contact.name?.split(' ')[0] || '';
  return (
    <Drawer title={contact.name} sub={`${contact.topic} · ${fmtDate(contact.createdDate)}`} onClose={onClose}>
      <div className="azp-section-title" style={{ marginTop: 14 }}>Message</div>
      <div className="azp-msg">{contact.message}</div>
      <div className="azp-actions-row">
        <a className="azp-btn azp-btn--sm azp-btn-wa" href={waTo(contact.phone, `Hi ${first}, this is ${BRAND.name} replying to your message.`)} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={15} /> WhatsApp</a>
        <a className="azp-btn azp-btn--sm" href={`tel:+91${digits(contact.phone)}`}><Phone size={14} /> Call</a>
        {contact.email && <a className="azp-btn azp-btn--sm" href={`mailto:${contact.email}?subject=${encodeURIComponent(`Re: your message to ${BRAND.name}`)}`}><Mail size={14} /> Reply by email</a>}
      </div>
      <div className="azp-section-title">Status</div>
      <PillSelect value={contact.status} options={CONTACT_STATUSES} dots={CONTACT_DOT} busy={saving} onChange={(s) => onStatus(contact, s)} label="Status" />
      <p className="azp-panel-sub" style={{ marginTop: 6 }}>Mark it Contacted after you reply, and Closed once it is resolved.</p>
      <div className="azp-section-title">Details</div>
      <dl className="azp-dl">
        <div><dt>Name</dt><dd>{contact.name}</dd></div>
        <div><dt>Phone</dt><dd>{fmtPhone(contact.phone)}</dd></div>
        <div><dt>Email</dt><dd>{contact.email || '—'}</dd></div>
        <div><dt>Topic</dt><dd>{contact.topic}</dd></div>
        <div><dt>Received</dt><dd>{fmtDate(contact.createdDate)}</dd></div>
        {contact.updatedDate && <div><dt>Last updated</dt><dd>{fmtDate(contact.updatedDate)}</dd></div>}
      </dl>
    </Drawer>
  );
}

// ── Portal shell ────────────────────────────────────────────────────
export default function ServiceRequestsPortal() {
  const navigate = useNavigate();
  const [session, setSession] = useState(readSession);
  const key = session?.token || '';
  const authHeaders = useMemo(() => ({ Authorization: `Bearer ${key}` }), [key]);

  const [active, setActive] = useState('requests');
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSE_KEY) === '1');
  const [menu, setMenu] = useState(null);
  const [issues, setIssues] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [health, setHealth] = useState({ status: 'checking', ms: null });
  const [updatedAt, setUpdatedAt] = useState(null);
  const [savingId, setSavingId] = useState(null);
  const [visSavingId, setVisSavingId] = useState(null);
  const [contactSavingId, setContactSavingId] = useState(null);
  const [openIssue, setOpenIssue] = useState(null);
  const [openContact, setOpenContact] = useState(null);
  const [toasts, setToasts] = useState([]);

  const envRef = useRef(null);
  const userRef = useRef(null);
  const bellRef = useRef(null);
  const closeMenu = useCallback(() => setMenu(null), []);
  useOutside(envRef, menu === 'env', closeMenu);
  useOutside(userRef, menu === 'user', closeMenu);
  useOutside(bellRef, menu === 'bell', closeMenu);

  useEffect(() => { document.title = `Operations Portal · ${BRAND.name}`; }, []);

  const notify = useCallback((text, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, text, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const logout = useCallback((revoke = true) => {
    if (revoke && key) fetch(`${ISSUES_API}/portal/logout`, { method: 'POST', headers: authHeaders }).catch(() => {});
    sessionStorage.removeItem(SESSION_STORE);
    setSession(null); setIssues([]); setContacts([]); setOpenIssue(null); setOpenContact(null); setMenu(null);
    navigate('/portalmanagement', { replace: true });
  }, [key, authHeaders, navigate]);

  const login = (s) => { sessionStorage.setItem(SESSION_STORE, JSON.stringify(s)); setSession(s); };

  // Session id in the address bar; sign out when the token expires.
  useEffect(() => {
    if (!session) return undefined;
    const want = `?session=${session.sessionId}`;
    if (window.location.search !== want) navigate(`/portalmanagement${want}`, { replace: true });
    const t = setTimeout(() => logout(false), Math.max(0, new Date(session.expiresAt).getTime() - Date.now()));
    return () => clearTimeout(t);
  }, [session, navigate, logout]);

  const load = useCallback(async (quiet = false) => {
    if (!key) return;
    if (!quiet) setLoading(true);
    const t0 = performance.now();
    try {
      const [ri, rc] = await Promise.all([
        fetch(ISSUES_API, { headers: authHeaders }),
        fetch(CONTACTS_API, { headers: authHeaders }),
      ]);
      if (ri.status === 401 || rc.status === 401) { logout(false); return; }
      if (!ri.ok) throw new Error();
      const di = await ri.json();
      const dc = rc.ok ? await rc.json() : [];
      setIssues(Array.isArray(di) ? di.map((d) => ({ ...d, status: d.status || 'Pending', progress: d.progress ?? 0 })) : []);
      setContacts(Array.isArray(dc) ? dc.map((d) => ({ ...d, status: d.status || 'New' })) : []);
      setHealth({ status: 'up', ms: Math.round(performance.now() - t0) });
      setUpdatedAt(new Date());
    } catch {
      setHealth({ status: 'down', ms: null });
      if (!quiet) notify(`Couldn't load data. Is the API running at ${API_BASE}?`, 'error');
    } finally {
      if (!quiet) setLoading(false);
    }
  }, [key, authHeaders, logout, notify]);

  useEffect(() => { load(); }, [load]);
  // Live: refresh quietly every 30 seconds while the tab is visible.
  useEffect(() => {
    if (!key) return undefined;
    const t = setInterval(() => { if (document.visibilityState === 'visible') load(true); }, LIVE_MS);
    return () => clearInterval(t);
  }, [key, load]);

  const put = async (url, body) => {
    const res = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json', ...authHeaders }, body: JSON.stringify(body) });
    if (res.status === 401) { logout(false); throw new Error('auth'); }
    if (!res.ok) throw new Error('failed');
    return res.json();
  };

  const changeStatus = async (issue, status) => {
    if (status === issue.status) return;
    const prev = issues;
    setIssues((l) => l.map((i) => (i.id === issue.id ? { ...i, status } : i)));
    setSavingId(issue.id);
    try {
      const u = await put(`${ISSUES_API}/${issue.id}/status`, { status });
      setIssues((l) => l.map((i) => (i.id === issue.id ? { ...u, status: u.status || 'Pending' } : i)));
      notify(`${issue.trackingId} moved to ${status}.${issue.email ? ' Customer emailed.' : ''} Tap WhatsApp to send the update.`);
    } catch (e) {
      setIssues(prev);
      if (e.message !== 'auth') notify('Status update failed. Please try again.', 'error');
    } finally { setSavingId(null); }
  };

  const [syncing, setSyncing] = useState(false);
  const syncSheet = async () => {
    setSyncing(true);
    try {
      const res = await fetch(`${ISSUES_API}/portal/sheet-sync`, { method: 'POST', headers: authHeaders });
      if (res.status === 401) { logout(false); return; }
      const data = await res.json().catch(() => ({}));
      if (res.ok) notify(`Google Sheet updated: ${data.count} request${data.count === 1 ? '' : 's'}.`);
      else notify(data.error || 'Google Sheet sync failed. Please try again.', res.status === 503 ? 'info' : 'error');
    } catch {
      notify('Google Sheet sync failed. Please try again.', 'error');
    } finally { setSyncing(false); }
  };

  const changeVisibility = async (issue, published) => {
    setVisSavingId(issue.id);
    try {
      const u = await put(`${ISSUES_API}/${issue.id}/feedback-visibility`, { published });
      setIssues((l) => l.map((i) => (i.id === issue.id ? { ...u, status: u.status || 'Pending' } : i)));
      notify(published ? 'Review is now shown on the website.' : 'Review hidden from the website.', 'info');
    } catch (e) {
      if (e.message !== 'auth') notify('Could not update the review. Please try again.', 'error');
    } finally { setVisSavingId(null); }
  };

  const changeContactStatus = async (contact, status) => {
    if (status === contact.status) return;
    const prev = contacts;
    setContacts((l) => l.map((c) => (c.id === contact.id ? { ...c, status } : c)));
    setContactSavingId(contact.id);
    try {
      const u = await put(`${CONTACTS_API}/${contact.id}/status`, { status });
      setContacts((l) => l.map((c) => (c.id === contact.id ? u : c)));
      notify(`Message from ${contact.name} marked ${status}.`);
    } catch (e) {
      setContacts(prev);
      if (e.message !== 'auth') notify('Status update failed. Please try again.', 'error');
    } finally { setContactSavingId(null); }
  };

  if (!session) return <Login onLogin={login} />;

  const pending = issues.filter((i) => i.status === 'Pending').length;
  const newContacts = contacts.filter((c) => c.status === 'New').length;
  const navCount = { requests: pending, contacts: newContacts };
  const current = SECTIONS.find((s) => s.id === active);
  const bellItems = [
    pending ? { id: 'requests', icon: Wrench, text: `${pending} repair request${pending === 1 ? '' : 's'} waiting` } : null,
    newContacts ? { id: 'contacts', icon: Inbox, text: `${newContacts} new contact message${newContacts === 1 ? '' : 's'}` } : null,
  ].filter(Boolean);
  const bellCount = pending + newContacts;
  const go = (id) => { setActive(id); setMenu(null); };
  const refresh = () => { load(); notify(`${current.label} refreshed.`, 'info'); };
  const toggleCollapsed = () => setCollapsed((c) => { localStorage.setItem(COLLAPSE_KEY, c ? '0' : '1'); return !c; });
  const selIssue = issues.find((i) => i.id === openIssue);
  const selContact = contacts.find((c) => c.id === openContact);
  const siteUrl = window.location.origin;

  return (
    <div className="azp-root">
      <header className="azp-topbar">
        <div className="azp-brandmark">
          <button type="button" className="azp-logo" onClick={() => go('requests')} aria-label="Portal home"><img src={logo} alt="" /></button>
          <div className="azp-app-name"><strong>{BRAND.name} Operations</strong><span>Production</span></div>
        </div>

        <div className="azp-ctx azp-ctx-hide-md" ref={envRef}>
          <button type="button" className="azp-ctx-btn" onClick={() => setMenu(menu === 'env' ? null : 'env')} aria-expanded={menu === 'env'} aria-haspopup="menu">
            <span>Service desk · {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span><ChevronDown size={16} />
          </button>
          {menu === 'env' && (
            <div className="azp-menu" role="menu" style={{ minWidth: 300 }}>
              <div className="azp-menu-info"><strong>Production</strong>API: {API_BASE}</div>
              <div className="azp-menu-sep" />
              <div className="azp-menu-info" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Server size={14} />
                {health.status === 'up' ? <span>API online · {health.ms} ms</span> : health.status === 'down' ? <span style={{ color: 'var(--azp-red)' }}>API unreachable</span> : <span>Checking API…</span>}
              </div>
              <div className="azp-menu-sep" />
              <a className="azp-menu-item" href={siteUrl} target="_blank" rel="noopener noreferrer"><Globe size={15} /> Open website <ExternalLink size={13} className="azp-menu-meta" /></a>
              <button type="button" className="azp-menu-item" onClick={() => { load(); setMenu(null); }}><RefreshCw size={15} /> Re-check API</button>
            </div>
          )}
        </div>

        <div className="azp-top-right">
          <span className="azp-secure-chip" title={`Session ${session.sessionId} · expires ${new Date(session.expiresAt).toLocaleString('en-IN')}`}>
            <ShieldCheck size={13} /> SECURE · {shortId(session.sessionId)}
          </span>
          <a className="azp-top-link" href={siteUrl} target="_blank" rel="noopener noreferrer">Website</a>
          <div className="azp-ctx" ref={userRef}>
            <button type="button" className="azp-user-btn" onClick={() => setMenu(menu === 'user' ? null : 'user')} aria-label="Account" aria-expanded={menu === 'user'} aria-haspopup="menu">
              <CircleUserRound size={26} strokeWidth={1.6} />
            </button>
            {menu === 'user' && (
              <div className="azp-menu azp-menu--right" role="menu" style={{ minWidth: 270 }}>
                <div className="azp-menu-info"><strong>Store staff</strong>{BRAND.name} operations</div>
                <div className="azp-menu-sep" />
                <div className="azp-menu-info" style={{ display: 'flex', alignItems: 'center', gap: 8 }}><ShieldCheck size={14} /> Session {shortId(session.sessionId)}</div>
                <div className="azp-menu-info" style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 0 }}><Clock size={14} /> Signed in until {fmtClock(session.expiresAt)}</div>
                <div className="azp-menu-sep" />
                <button type="button" role="menuitem" className="azp-menu-item" onClick={() => logout()}><LogOut size={15} /> Sign out</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="azp-shell">
        <aside className={`azp-side${collapsed ? ' is-collapsed' : ''}`} aria-label="Portal sections">
          <div className="azp-side-toggle">
            <button type="button" onClick={toggleCollapsed} aria-label={collapsed ? 'Expand menu' : 'Collapse menu'} title={collapsed ? 'Expand menu' : 'Collapse menu'}>
              <PanelLeftClose size={18} style={{ transform: collapsed ? 'scaleX(-1)' : 'none' }} />
            </button>
          </div>
          <nav className="azp-nav">
            {SECTIONS.map((s) => (
              <button key={s.id} type="button" className={`azp-nav-item${active === s.id ? ' is-active' : ''}`} onClick={() => go(s.id)}
                aria-current={active === s.id ? 'page' : undefined} title={s.label}>
                <s.icon size={18} strokeWidth={1.7} />
                <span className="azp-nav-label">{s.label}</span>
                {navCount[s.id] > 0 && <span className="azp-nav-count">{navCount[s.id]}</span>}
              </button>
            ))}
            <button type="button" className="azp-nav-item" onClick={() => logout()} title="Sign out" aria-label="Sign out">
              <LogOut size={18} strokeWidth={1.7} />
              <span className="azp-nav-label">Sign out</span>
            </button>
          </nav>
          <div className="azp-side-foot">
            {health.status === 'up' ? <><span className="azp-live-dot" />All systems operational</> : health.status === 'down' ? <span style={{ color: 'var(--azp-red)' }}>API unreachable</span> : 'Checking status…'}
            <div>PROD · {health.ms != null ? `${health.ms} ms` : '—'}</div>
            <div>Secure session · until {fmtClock(session.expiresAt)}</div>
          </div>
        </aside>

        <main className="azp-main">
          <div className="azp-crumbbar">
            <nav className="azp-crumbs" aria-label="Breadcrumb">
              <button type="button" onClick={() => go('requests')}>Operations Portal</button>
              <ChevronRight size={14} style={{ flexShrink: 0 }} />
              <span className="is-current">{current.label}</span>
            </nav>
            <div className="azp-crumb-actions">
              <span className="azp-live" title="Data refreshes every 30 seconds">
                <span className="azp-live-dot" />Live{updatedAt ? ` · ${fmtClock(updatedAt)}` : ''}
              </span>
              <div className="azp-seg">
                <button type="button" onClick={refresh}><RefreshCw size={12} className={loading ? 'azp-spin' : ''} /> Refresh</button>
                <button type="button" className="is-on" onClick={() => window.open(siteUrl, '_blank', 'noopener')}><Globe size={12} /> Website</button>
              </div>
              <div className="azp-ctx" ref={bellRef}>
                <button type="button" className="azp-bell" onClick={() => setMenu(menu === 'bell' ? null : 'bell')} aria-label={`Notifications${bellCount ? `, ${bellCount} need attention` : ''}`} aria-expanded={menu === 'bell'}>
                  <Bell size={18} />
                  {bellCount > 0 && <span className="azp-bell-count">{bellCount > 99 ? '99+' : bellCount}</span>}
                </button>
                {menu === 'bell' && (
                  <div className="azp-menu azp-menu--right" role="menu" style={{ minWidth: 290 }}>
                    <div className="azp-menu-label">Needs attention</div>
                    {bellItems.length === 0 ? <div className="azp-menu-info">You’re all caught up.</div> : bellItems.map((b) => (
                      <button key={b.id} type="button" role="menuitem" className="azp-menu-item" onClick={() => go(b.id)}>
                        <b.icon size={15} /> {b.text} <ChevronRight size={14} className="azp-menu-meta" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="azp-body">
            {active === 'requests' && <RequestsView issues={issues} loading={loading} savingId={savingId} onStatus={changeStatus} onOpen={setOpenIssue} onSyncSheet={syncSheet} syncing={syncing} />}
            {active === 'contacts' && <ContactsView contacts={contacts} loading={loading} savingId={contactSavingId} onStatus={changeContactStatus} onOpen={setOpenContact} />}
          </div>

          <footer className="azp-foot">
            <span>© {new Date().getFullYear()} {BRAND.name} · Operations Portal · Authorised staff only</span>
            <nav>
              <a href={siteUrl} target="_blank" rel="noopener noreferrer">Website</a>
              <Link to="/termsconditions">Terms</Link>
              <Link to="/privacypolicy">Privacy</Link>
            </nav>
          </footer>
        </main>
      </div>

      {selIssue && (
        <RequestDrawer issue={selIssue} saving={savingId === selIssue.id} visSaving={visSavingId === selIssue.id}
          onStatus={changeStatus} onVisibility={changeVisibility} onClose={() => setOpenIssue(null)} />
      )}
      {selContact && (
        <ContactDrawer contact={selContact} saving={contactSavingId === selContact.id} onStatus={changeContactStatus} onClose={() => setOpenContact(null)} />
      )}

      <div className="azp-toasts" aria-live="polite">
        {toasts.map((t) => {
          const Icon = t.type === 'error' ? AlertCircle : t.type === 'info' ? Info : CheckCircle2;
          return (
            <div key={t.id} className={`azp-toast azp-toast--${t.type}`}>
              <Icon size={18} className="azp-toast-icon" />
              <span className="azp-toast-text">{t.text}</span>
              <button type="button" className="azp-toast-close" onClick={() => setToasts((l) => l.filter((x) => x.id !== t.id))} aria-label="Dismiss"><X size={15} /></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
