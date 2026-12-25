import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Wrench } from 'lucide-react';
import logo from '../assets/img/logo.webp';
import { BRAND, telLink, formatPhone } from '../config';

const serviceLinks = [
  { label: 'Mobile Phones', to: '/services#mobile' },
  { label: 'Tablets', to: '/services#tablets' },
  { label: 'iPads', to: '/services#ipads' },
  { label: 'MacBooks & Laptops', to: '/services#macbooks' },
  { label: 'Smartwatches', to: '/services#smartwatch' },
  { label: 'Phones & Accessories', to: '/services#accessories' },
];

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', dropdown: true },
  { label: 'Track Repair', to: '/createrequest?tab=track' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, search } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); setSvcOpen(false); }, [pathname, search]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (to) => {
    const [path, q] = to.split('?');
    if (q) return pathname === path && search.includes(q);
    if (path === '/') return pathname === '/';
    if (path === '/createrequest') return false;
    return pathname.startsWith(path);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-ink/95 shadow-lg shadow-black/20 backdrop-blur-md' : 'bg-gradient-to-b from-ink/80 to-transparent'}`}>
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Link to="/" className="flex items-center gap-3" aria-label={`${BRAND.name} home`}>
          <img src={logo} alt="" className="h-10 w-10 rounded-full ring-2 ring-gold/60 sm:h-12 sm:w-12" />
          <span className="leading-none">
            <span className="block font-display text-lg font-bold text-white sm:text-xl">AZ’s</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light sm:text-[11px]">Mobile Nation</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) =>
            l.dropdown ? (
              <div key={l.label} className="group relative">
                <NavLink to={l.to} className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${isActive(l.to) ? 'text-gold-light' : 'text-white/80 hover:text-white'}`}>
                  {l.label} <ChevronDown size={14} className="transition group-hover:rotate-180" />
                </NavLink>
                <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800 p-2 shadow-2xl">
                    {serviceLinks.map((s) => (
                      <Link key={s.to} to={s.to} className="block rounded-xl px-4 py-2.5 text-sm text-white/80 transition hover:bg-white/5 hover:text-gold-light">
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={l.label} to={l.to} className={`rounded-full px-4 py-2 text-sm font-medium transition ${isActive(l.to) ? 'text-gold-light' : 'text-white/80 hover:text-white'}`}>
                {l.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={telLink()} className="flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-gold-light">
            <Phone size={15} /> {formatPhone(BRAND.primaryPhone)}
          </a>
          <Link to="/createrequest" className="btn-gold !px-5 !py-2.5"><Wrench size={15} /> Book a Repair</Link>
        </div>

        <button onClick={() => setOpen((v) => !v)} className="rounded-full p-2 text-white lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* mobile menu */}
      <div className={`overflow-y-auto border-t border-white/10 bg-ink transition-[max-height] duration-300 lg:hidden ${open ? 'max-h-[calc(100dvh-4rem)]' : 'max-h-0'}`}>
        <nav className="container-x flex flex-col py-4" aria-label="Mobile">
          {links.map((l) =>
            l.dropdown ? (
              <div key={l.label}>
                <button onClick={() => setSvcOpen((v) => !v)} className="flex w-full items-center justify-between py-3 text-base font-medium text-white/90">
                  {l.label} <ChevronDown size={18} className={`transition ${svcOpen ? 'rotate-180 text-gold' : ''}`} />
                </button>
                <div className={`grid overflow-hidden transition-all duration-300 ${svcOpen ? 'grid-rows-[1fr] pb-2' : 'grid-rows-[0fr]'}`}>
                  <div className="min-h-0 border-l border-gold/40 pl-4">
                    <Link to="/services" className="block py-2 text-sm text-gold-light">All services</Link>
                    {serviceLinks.map((s) => (
                      <Link key={s.to} to={s.to} className="block py-2 text-sm text-white/70">{s.label}</Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={l.label} to={l.to} className={`py-3 text-base font-medium ${isActive(l.to) ? 'text-gold-light' : 'text-white/90'}`}>{l.label}</Link>
            )
          )}
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
            <Link to="/createrequest" className="btn-gold"><Wrench size={16} /> Book a Repair</Link>
            <a href={telLink()} className="btn-outline-light"><Phone size={16} /> Call {formatPhone(BRAND.primaryPhone)}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
