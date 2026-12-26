import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import logo from '../assets/img/logo.webp';
import Wordmark from './Wordmark';
import SocialLinks from './SocialLinks';
import { BRAND, telLink, waLink, formatPhone } from '../config';

const cols = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Services', to: '/services' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Repairs',
    links: [
      { label: 'Book a Repair', to: '/createrequest' },
      { label: 'Track Your Repair', to: '/createrequest?tab=track' },
      { label: 'Mobile Phones', to: '/services#mobile' },
      { label: 'MacBooks & Laptops', to: '/services#macbooks' },
      { label: 'Phones & Accessories', to: '/services#accessories' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-x grid gap-12 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" className="h-14 w-14 rounded-full ring-2 ring-gold/60" loading="lazy" />
            <Wordmark size="lg" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            Repairs, new devices and accessories for every brand, under one roof near Paradise Circle. Handled with care, every time.
          </p>
          <SocialLinks className="mt-6" size={40} />
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">{c.title}</h3>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/65 transition hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Visit the store</h3>
          <ul className="mt-5 space-y-4 text-sm text-white/65">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <a href={BRAND.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {BRAND.address.line1}, {BRAND.address.line2}, {BRAND.address.line3}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
              <span className="flex flex-col gap-1">
                {BRAND.phones.map((p) => (
                  <a key={p} href={telLink(p)} className="hover:text-white">{formatPhone(p)}</a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-gold" />
              <a href={`mailto:${BRAND.email}`} className="break-all hover:text-white">{BRAND.email}</a>
            </li>
            <li className="flex gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>{BRAND.hours.map((h) => <span key={h.day} className="block">{h.day}: {h.time}</span>)}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacypolicy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/termsconditions" className="hover:text-white">Terms & Conditions</Link>
            <a href="https://tallyanceglobal.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-gold-light">
              Built by Tallyance Global <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
