import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, X, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import logo from '../assets/img/logo.webp';
import { BRAND, telLink, waLink, formatPhone } from '../config';

const hoursText = BRAND.hours.map((h) => `• ${h.day}: ${h.time}`).join('\n');

const answers = {
  location: `📍 You can find us at:\n\n${BRAND.address.line1}\n${BRAND.address.line2}\n${BRAND.address.line3}\n\nTap "WhatsApp" below and we'll share the live location.`,
  hours: `⏰ Store hours:\n\n${hoursText}`,
  repair: '🔧 We repair phones, tablets, iPads, MacBooks & laptops and smartwatches, across all major brands. Most repairs take 30–60 minutes.\n\nWant to book one now?',
  track: '🔎 Have a tracking ID (like AZM-XXXXXXXX)? Open "Track Repair" to see live status.',
  contact: `📞 Call / WhatsApp: ${formatPhone(BRAND.primaryPhone)}\n${BRAND.phones.slice(1).map((p) => `☎️ ${formatPhone(p)}`).join('\n')}\n📧 ${BRAND.email}`,
};

const quick = [
  { key: 'repair', text: '🔧 Book a repair' },
  { key: 'track', text: '🔎 Track my repair' },
  { key: 'location', text: '📍 Where are you?' },
  { key: 'hours', text: '⏰ Store hours' },
];

const pickAnswer = (t) => {
  const s = t.toLowerCase();
  if (/(where|location|address|map|direction)/.test(s)) return 'location';
  if (/(hour|time|open|close|sunday|timing)/.test(s)) return 'hours';
  if (/(track|status|azm-)/.test(s)) return 'track';
  if (/(call|phone|number|contact|email)/.test(s)) return 'contact';
  return 'repair';
};

export default function WhatsAppSupport() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'bot', text: `👋 Welcome to ${BRAND.name}! How can we help you today?`, at: new Date() },
  ]);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing, open]);

  const reply = (key, userText) => {
    setMessages((m) => [...m, { from: 'user', text: userText, at: new Date() }]);
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: answers[key], at: new Date(), action: key }]);
      setTyping(false);
    }, 650);
  };

  const onSend = (e) => {
    e.preventDefault();
    const t = input.trim();
    if (!t) return;
    setInput('');
    reply(pickAnswer(t), t);
  };

  const go = (path) => { setOpen(false); navigate(path); };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {open && (
        <div className="mb-4 flex h-[min(32rem,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-sm animate-fadeUp flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="h-10 w-10 rounded-full ring-2 ring-gold/60" />
              <div>
                <p className="text-sm font-semibold">{BRAND.name}</p>
                <p className="flex items-center gap-1.5 text-[11px] text-white/60"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Typically replies quickly</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-1.5 hover:bg-white/10" aria-label="Close chat"><X size={18} /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-cream px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${m.from === 'user' ? 'rounded-br-md bg-ink text-white' : 'rounded-bl-md bg-white text-ink-800 ring-1 ring-black/5'}`}>
                  <p className="whitespace-pre-wrap break-words">{m.text}</p>
                  {m.action === 'repair' && <button onClick={() => go('/createrequest')} className="mt-2 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">Book a repair →</button>}
                  {m.action === 'track' && <button onClick={() => go('/createrequest?tab=track')} className="mt-2 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">Track repair →</button>}
                  <span className={`mt-1 block text-[10px] ${m.from === 'user' ? 'text-white/50' : 'text-stone-400'}`}>
                    {m.at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 ring-1 ring-black/5 w-fit">
                {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-stone-400" style={{ animationDelay: `${d * 0.15}s` }} />)}
              </div>
            )}
            {messages.length === 1 && !typing && (
              <div className="flex flex-wrap gap-2 pt-1">
                {quick.map((q) => (
                  <button key={q.key} onClick={() => reply(q.key, q.text)} className="rounded-full border border-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:bg-gold hover:text-ink">
                    {q.text}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="space-y-2 border-t border-black/5 bg-white p-3">
            <form onSubmit={onSend} className="flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message…" className="field !rounded-full !py-2.5" aria-label="Message" />
              <button type="submit" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white hover:bg-ink-700" aria-label="Send"><Send size={16} /></button>
            </form>
            <div className="grid grid-cols-2 gap-2">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn !py-2 bg-[#25D366] text-white hover:bg-[#1fb857]"><FaWhatsapp size={17} /> WhatsApp</a>
              <a href={telLink()} className="btn-dark !py-2"><Phone size={16} /> Call</a>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={() => setOpen((v) => !v)}
          className={`group relative grid h-14 w-14 place-items-center rounded-full text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition hover:scale-105 sm:h-[3.75rem] sm:w-[3.75rem] ${open ? 'bg-ink' : 'bg-[#25D366]'}`}
          aria-label={open ? 'Close chat' : 'Chat with us on WhatsApp'}
        >
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35" />}
          {open ? <X size={26} className="relative" /> : <FaWhatsapp size={32} className="relative" />}
        </button>
      </div>
    </div>
  );
}
