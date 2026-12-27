import { useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { CheckCircle2, Copy, Loader2, Send, ChevronDown, Search } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { BRAND, ISSUES_API, waLink } from '../config';
import { SITE_URL } from '../../seo.config.js';

const mobileBrands = {
  Apple: ['iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16', 'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15', 'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14', 'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 mini', 'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 12 mini', 'iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11', 'iPhone SE (3rd gen)', 'iPhone SE (2nd gen)', 'iPhone XR', 'iPhone XS', 'iPad', 'iPad Air', 'iPad mini', 'iPad Pro', 'MacBook Air', 'MacBook Pro', 'Apple Watch'],
  Samsung: ['Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy S23 Ultra', 'Galaxy S23+', 'Galaxy S23', 'Galaxy S23 FE', 'Galaxy S22 Ultra', 'Galaxy S21 FE', 'Galaxy Z Fold 6', 'Galaxy Z Flip 6', 'Galaxy Z Fold 5', 'Galaxy Z Flip 5', 'Galaxy A55', 'Galaxy A35', 'Galaxy A54', 'Galaxy A34', 'Galaxy A15', 'Galaxy M55', 'Galaxy M35', 'Galaxy M34', 'Galaxy F54', 'Galaxy Tab S9', 'Galaxy Tab A9', 'Galaxy Watch'],
  OnePlus: ['OnePlus 12', 'OnePlus 12R', 'OnePlus 11', 'OnePlus 11R', 'OnePlus 10 Pro', 'OnePlus 10T', 'OnePlus 10R', 'OnePlus 9 Pro', 'OnePlus 9', 'OnePlus 8T', 'OnePlus Nord 4', 'OnePlus Nord 3', 'OnePlus Nord CE 4', 'OnePlus Nord CE 3', 'OnePlus Pad'],
  Xiaomi: ['Xiaomi 14', 'Xiaomi 13 Pro', 'Redmi Note 13 Pro+', 'Redmi Note 13 Pro', 'Redmi Note 13', 'Redmi Note 12 Pro', 'Redmi Note 12', 'Redmi 13C', 'Redmi 12', 'Poco X6 Pro', 'Poco X6', 'Poco F6', 'Poco M6 Pro', 'Xiaomi Pad 6'],
  Vivo: ['Vivo X100 Pro', 'Vivo X100', 'Vivo V30 Pro', 'Vivo V30', 'Vivo V29', 'Vivo T3', 'Vivo T2', 'Vivo Y200', 'Vivo Y100', 'Vivo Y56', 'Vivo Y36', 'iQOO 12', 'iQOO Neo 9 Pro', 'iQOO Z9'],
  Oppo: ['Oppo Find X7', 'Oppo Find N3', 'Oppo Reno 12 Pro', 'Oppo Reno 12', 'Oppo Reno 11 Pro', 'Oppo Reno 11', 'Oppo F27 Pro+', 'Oppo F25 Pro', 'Oppo A79', 'Oppo A59', 'Oppo A78'],
  Realme: ['Realme GT 6', 'Realme GT 2 Pro', 'Realme 13 Pro+', 'Realme 12 Pro+', 'Realme 12 Pro', 'Realme 12', 'Realme 11 Pro', 'Realme Narzo 70 Pro', 'Realme C67', 'Realme C55'],
  Google: ['Pixel 9 Pro', 'Pixel 9', 'Pixel 8 Pro', 'Pixel 8', 'Pixel 8a', 'Pixel 7 Pro', 'Pixel 7', 'Pixel 7a', 'Pixel 6 Pro', 'Pixel 6', 'Pixel 6a'],
  Motorola: ['Edge 50 Pro', 'Edge 50 Fusion', 'Edge 40', 'Razr 50', 'Moto G85', 'Moto G84', 'Moto G64', 'Moto G54', 'Moto G34'],
  Nothing: ['Nothing Phone (2a)', 'Nothing Phone (2)', 'Nothing Phone (1)', 'CMF Phone 1'],
  Nokia: ['Nokia G42', 'Nokia G60', 'Nokia X30', 'Nokia C32'],
  Huawei: ['Huawei P60 Pro', 'Huawei Mate 50 Pro', 'Huawei Nova 11'],
  Asus: ['ROG Phone 8', 'ROG Phone 7', 'Zenfone 11 Ultra', 'Zenfone 10', 'Asus laptop'],
  Sony: ['Xperia 1 V', 'Xperia 5 V', 'Xperia 10 V'],
  Lenovo: ['Lenovo Tab', 'Lenovo laptop'],
  HP: ['HP laptop'],
  Dell: ['Dell laptop'],
};

const issueTypes = [
  'Screen / display damage', 'Battery draining / swollen', 'Not charging / charging port', 'Phone not switching on',
  'Camera issue', 'Speaker / microphone issue', 'Water damage', 'Back glass / body damage', 'Buttons not working',
  'Software / hanging / update', 'Network / SIM issue', 'Overheating', 'Data backup / transfer', 'Other',
];

const empty = { name: '', email: '', phone: '', address: '', mobileBrand: '', mobileModel: '', issueType: '', customIssue: '' };

function Combo({ id, label, value, onChange, options, placeholder, error, disabled }) {
  const [open, setOpen] = useState(false);
  const blurT = useRef();
  const list = useMemo(() => {
    const q = value.trim().toLowerCase();
    return (q ? options.filter((o) => o.toLowerCase().includes(q)) : options).slice(0, 60);
  }, [value, options]);

  return (
    <div className="relative">
      <label className="label" htmlFor={id}>{label}</label>
      <div className="relative">
        <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => { onChange(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => { blurT.current = setTimeout(() => setOpen(false), 150); }}
          placeholder={placeholder}
          autoComplete="off"
          className={`field !pl-10 !pr-9 ${error ? 'field-error' : ''} disabled:bg-stone-100`}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
        />
        <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
      </div>
      {open && list.length > 0 && (
        <ul id={`${id}-list`} role="listbox" className="absolute z-20 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-black/10 bg-white py-1 shadow-xl">
          {list.map((o) => (
            <li key={o}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { clearTimeout(blurT.current); onChange(o); setOpen(false); }}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-gold-soft ${o === value ? 'font-semibold text-gold-dark' : 'text-ink-700'}`}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default function NewIssueForm({ onShowToast, onTrack }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  const brandKey = Object.keys(mobileBrands).find((b) => b.toLowerCase() === form.mobileBrand.trim().toLowerCase());
  const models = brandKey ? mobileBrands[brandKey] : [];

  const set = (name, value) => {
    setForm((f) => ({ ...f, [name]: value, ...(name === 'mobileBrand' ? { mobileModel: '' } : {}) }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };
  const onInput = (e) => {
    const { name, value } = e.target;
    set(name, name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (!form.mobileBrand.trim()) e.mobileBrand = 'Select or type your brand';
    if (!form.mobileModel.trim()) e.mobileModel = 'Select or type your model';
    if (!form.issueType) e.issueType = 'Choose the problem';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      onShowToast?.('Please check the highlighted fields', 'error');
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setLoading(true);
    try {
      const payload = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
      const res = await axios.post(ISSUES_API, payload, { timeout: 15000 });
      setTrackingId(res.data.trackingId);
      onShowToast?.('Repair request registered', 'success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const msg = err.response?.data?.error || (err.code === 'ERR_NETWORK' ? 'Cannot reach the server. Please call us instead.' : 'Something went wrong. Please try again.');
      onShowToast?.(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(trackingId); onShowToast?.('Tracking ID copied', 'success'); }
    catch { onShowToast?.('Copy failed, please note it down', 'warning'); }
  };

  if (trackingId) {
    const device = `${form.mobileBrand} ${form.mobileModel}`.trim();
    const waText = [
      `Hi ${BRAND.name} 👋`,
      'I just booked a repair on your website.',
      '',
      `*Tracking ID:* ${trackingId}`,
      `*Name:* ${form.name.trim()}`,
      `*Device:* ${device}`,
      `*Problem:* ${form.issueType}`,
      '',
      `Track: ${SITE_URL}/createrequest?track=${trackingId}`,
    ].join('\n');
    return (
      <div className="animate-fadeUp text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100"><CheckCircle2 size={34} className="text-emerald-600" /></div>
        <h3 className="h-display mt-5 text-3xl text-ink">Request received!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">Thank you, {form.name.split(' ')[0]}. Our technician will call you on <strong>{form.phone}</strong> shortly to confirm the details and share an estimate.</p>
        <div className="mx-auto mt-8 max-w-sm rounded-3xl bg-ink p-6 text-white">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-light">Your tracking ID</p>
          <p className="mt-2 font-mono text-2xl font-bold tracking-wider text-gold sm:text-3xl">{trackingId}</p>
          <p className="mt-2 text-xs text-white/60">Save it. You will need it to check your repair status.</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button onClick={copy} className="btn-outline-light !py-2"><Copy size={15} /> Copy</button>
            <button onClick={() => onTrack?.(trackingId)} className="btn-gold !py-2">Track now</button>
          </div>
          <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="btn mt-2 w-full !py-2.5 bg-[#25D366] text-white hover:bg-[#1fb857]">
            <FaWhatsapp size={17} /> Send to us on WhatsApp
          </a>
          <p className="mt-2 text-[11px] leading-snug text-white/55">Keeps your tracking ID safe in your WhatsApp chat with us.</p>
        </div>
        {form.email.trim() && (
          <p className="mx-auto mt-4 max-w-sm text-xs text-stone-500">A confirmation email with your tracking ID is on its way to <strong className="text-stone-700">{form.email.trim()}</strong>.</p>
        )}
        <button onClick={() => { setTrackingId(''); setForm(empty); setErrors({}); }} className="mt-6 text-sm font-semibold text-gold-dark hover:underline">Book another repair</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <fieldset>
        <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-ink"><span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs text-gold">1</span> Your details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="f-name">Full name *</label>
            <input id="f-name" name="name" value={form.name} onChange={onInput} maxLength={120} autoComplete="name" placeholder="Your name" className={`field ${errors.name ? 'field-error' : ''}`} />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label className="label" htmlFor="f-phone">Mobile number *</label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-stone-500">+91</span>
              <input id="f-phone" name="phone" value={form.phone} onChange={onInput} inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" className={`field !pl-12 ${errors.phone ? 'field-error' : ''}`} />
            </div>
            {errors.phone ? <p className="mt-1 text-xs text-red-600">{errors.phone}</p> : <p className="mt-1 text-xs text-stone-500">We will call you on this number.</p>}
          </div>
          <div>
            <label className="label" htmlFor="f-email">Email (optional)</label>
            <input id="f-email" name="email" type="email" value={form.email} onChange={onInput} autoComplete="email" placeholder="you@example.com" className={`field ${errors.email ? 'field-error' : ''}`} />
            {errors.email ? <p className="mt-1 text-xs text-red-600">{errors.email}</p> : <p className="mt-1 text-xs text-stone-500">Get a confirmation with your tracking ID.</p>}
          </div>
          <div>
            <label className="label" htmlFor="f-address">Area / address (optional)</label>
            <input id="f-address" name="address" value={form.address} onChange={onInput} maxLength={250} autoComplete="street-address" placeholder="For pickup, if needed" className="field" />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-ink"><span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs text-gold">2</span> Your device</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Combo id="f-mobileBrand" label="Brand *" value={form.mobileBrand} onChange={(v) => set('mobileBrand', v)} options={Object.keys(mobileBrands)} placeholder="Search or type brand" error={errors.mobileBrand} />
          <Combo id="f-mobileModel" label="Model *" value={form.mobileModel} onChange={(v) => set('mobileModel', v)} options={models} placeholder={form.mobileBrand ? 'Search or type model' : 'Choose brand first'} error={errors.mobileModel} disabled={!form.mobileBrand.trim()} />
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-ink"><span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs text-gold">3</span> The problem</legend>
        <div className="flex flex-wrap gap-2" id="f-issueType" tabIndex={-1}>
          {issueTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set('issueType', t)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${form.issueType === t ? 'border-ink bg-ink text-gold-light' : 'border-black/10 bg-white text-ink-700 hover:border-gold'}`}
            >
              {t}
            </button>
          ))}
        </div>
        {errors.issueType && <p className="mt-2 text-xs text-red-600">{errors.issueType}</p>}
        <div className="mt-5">
          <label className="label" htmlFor="f-customIssue">Anything else we should know? (optional)</label>
          <textarea id="f-customIssue" name="customIssue" value={form.customIssue} onChange={onInput} rows={3} maxLength={250} placeholder="E.g. dropped yesterday, touch works but display has lines" className="field resize-none" />
          <p className="mt-1 text-right text-[11px] text-stone-400">{form.customIssue.length}/250</p>
        </div>
      </fieldset>

      <button type="submit" disabled={loading} className="btn-gold w-full !py-4 text-base">
        {loading ? <><Loader2 size={18} className="animate-spin" /> Submitting…</> : <><Send size={18} /> Submit repair request</>}
      </button>
      <p className="text-center text-xs text-stone-500">No payment now. You approve the estimate before any work begins.</p>
    </form>
  );
}
