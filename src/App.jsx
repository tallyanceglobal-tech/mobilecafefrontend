import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppSupport from './components/WhatsAppSupport';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import PrivacyPolicy from './policyandtermscomponent/privacypolicy';
import TermsConditions from './policyandtermscomponent/termsconditions';
import SelectionWrapper from './wrappercomponent/SelectionWrapper';
import ServiceRequestsPortal from './portalcomponent/ServiceRequestsPortal';
import { BRAND } from './config';

const titles = {
  '/': `${BRAND.name} – Mobile Repair, Phones & Accessories in Secunderabad`,
  '/about': `About Us – ${BRAND.name}`,
  '/services': `Repair Services – ${BRAND.name}`,
  '/contact': `Contact – ${BRAND.name}`,
  '/createrequest': `Book or Track a Repair – ${BRAND.name}`,
  '/privacypolicy': `Privacy Policy – ${BRAND.name}`,
  '/termsconditions': `Terms & Conditions – ${BRAND.name}`,
};

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
    if (titles[pathname]) document.title = titles[pathname];
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-ink px-4 pt-20 text-center">
      <div>
        <p className="font-display text-8xl font-bold gold-text">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-white">This page needs a repair.</h1>
        <p className="mt-2 text-sm text-white/60">The page you are looking for does not exist.</p>
        <Link to="/" className="btn-gold mt-8">Back to home</Link>
      </div>
    </section>
  );
}

const toastStyle = {
  success: { cls: 'bg-ink text-white ring-emerald-400/40', icon: CheckCircle2, iconCls: 'text-emerald-400' },
  error: { cls: 'bg-white text-ink ring-red-300', icon: AlertCircle, iconCls: 'text-red-500' },
  warning: { cls: 'bg-white text-ink ring-amber-300', icon: AlertCircle, iconCls: 'text-amber-500' },
  info: { cls: 'bg-ink text-white ring-gold/40', icon: Info, iconCls: 'text-gold' },
};

function Shell() {
  const { pathname } = useLocation();
  const isPortal = pathname.startsWith('/portalmanagement');
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const onShowToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, message, type }]);
    setTimeout(() => removeToast(id), 3500);
  }, [removeToast]);

  return (
    <div className="flex min-h-screen flex-col">
      <RouteEffects />
      {!isPortal && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/createrequest" element={<SelectionWrapper onShowToast={onShowToast} />} />
          <Route path="/portalmanagement" element={<ServiceRequestsPortal />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/termsconditions" element={<TermsConditions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isPortal && <Footer />}
      {!isPortal && <WhatsAppSupport />}

      <div className="pointer-events-none fixed inset-x-4 top-20 z-[999] flex flex-col items-end gap-3 sm:inset-x-auto sm:right-6 sm:top-24" aria-live="polite">
        {toasts.map((t) => {
          const s = toastStyle[t.type] || toastStyle.info;
          return (
            <div key={t.id} className={`pointer-events-auto flex w-full max-w-sm animate-fadeUp items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl ring-1 ${s.cls}`}>
              <s.icon size={18} className={`shrink-0 ${s.iconCls}`} />
              <p className="flex-1 text-sm font-medium">{t.message}</p>
              <button onClick={() => removeToast(t.id)} className="opacity-60 hover:opacity-100" aria-label="Dismiss"><X size={16} /></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Shell />
    </Router>
  );
}
