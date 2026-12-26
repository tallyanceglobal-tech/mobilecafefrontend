import { FaInstagram, FaWhatsapp, FaPhone } from 'react-icons/fa6';
import { SiGooglemaps } from 'react-icons/si';
import { BRAND, telLink, waLink } from '../config';

// Only the channels the shop actually has. Add Facebook / YouTube here once those pages exist.
const LINKS = [
  { label: 'Instagram', href: BRAND.instagram, icon: FaInstagram, bg: 'bg-[radial-gradient(circle_at_30%_110%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]', external: true },
  { label: 'WhatsApp', href: waLink(), icon: FaWhatsapp, bg: 'bg-[#25D366]', external: true },
  { label: 'Google Maps', href: BRAND.mapLink, icon: SiGooglemaps, bg: 'bg-[#EA4335]', external: true },
  { label: 'Call us', href: telLink(), icon: FaPhone, bg: 'bg-gold', iconClass: 'text-ink', external: false },
];

export default function SocialLinks({ size = 40, className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {LINKS.map((l) => (
        <a
          key={l.label}
          href={l.href}
          {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={l.label}
          title={l.label}
          style={{ width: size, height: size }}
          className={`grid place-items-center rounded-full shadow-lg shadow-black/20 ring-1 ring-white/15 transition duration-200 hover:-translate-y-0.5 hover:scale-105 ${l.bg}`}
        >
          <l.icon size={Math.round(size * 0.47)} className={l.iconClass || 'text-white'} />
        </a>
      ))}
    </div>
  );
}
