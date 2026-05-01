import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation, site, officials } from '../../data/content';
import { images } from '../../data/images';
import { useLang } from '../../context/LanguageContext';

// Language toggle pill — two segmented buttons
function LangToggle({ lang, setLang }) {
  return (
    <div
      className="flex items-center border border-forest-600/40 rounded-full overflow-hidden shrink-0 bg-white/60 backdrop-blur-sm shadow-sm"
      role="group"
      aria-label="Language toggle"
    >
      <button
        type="button"
        onClick={() => setLang('mr')}
        aria-pressed={lang === 'mr'}
        className={`px-3 py-1.5 text-xs font-semibold transition-all font-marathi rounded-full ${
          lang === 'mr'
            ? 'bg-forest-800 text-white shadow-sm'
            : 'text-ink-600 hover:text-forest-800'
        }`}
      >
        मराठी
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-3 py-1.5 text-xs font-semibold transition-all rounded-full ${
          lang === 'en'
            ? 'bg-forest-800 text-white shadow-sm'
            : 'text-ink-600 hover:text-forest-800'
        }`}
      >
        EN
      </button>
    </div>
  );
}

// Honorable officials scrolling band
function OfficialsBand() {
  const { lang, t } = useLang();
  const items = officials.filter((o) => o.tier === 'state' || o.tier === 'admin');
  const all = [...items, ...items];

  return (
    <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 text-white text-xs overflow-hidden border-b border-forest-800/50">
      <div className="flex items-center">
        <div className="shrink-0 bg-harvest-500 text-forest-950 font-bold px-4 py-1.5 whitespace-nowrap z-10 text-[11px] uppercase tracking-wide shadow-[2px_0_8px_rgba(0,0,0,0.2)]">
          <span className={lang === 'mr' ? 'font-marathi' : ''}>
            {lang === 'mr' ? 'सन्माननिय पदाधिकारी' : 'Esteemed Officials'}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div
            className="flex animate-marquee whitespace-nowrap gap-0"
            onMouseEnter={(e) => { e.currentTarget.style.animationPlayState = 'paused'; }}
            onMouseLeave={(e) => { e.currentTarget.style.animationPlayState = 'running'; }}
          >
            {all.map((o, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-5 py-1.5 border-r border-forest-800/40 last:border-r-0 hover:bg-forest-800/30 transition-colors"
              >
                <span className={`text-harvest-300/90 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {t(o.role)}
                </span>
                <span className="text-white/30 mx-1">—</span>
                <span className={`text-white/85 font-medium ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {lang === 'mr' ? o.name : (o.nameEn || o.name)}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Logo({ lang, scrolled }) {
  return (
    <Link to="/" className="flex items-center gap-3 group" aria-label="Go to home">
      <span className={`grid place-items-center rounded-xl overflow-hidden p-1 shrink-0 transition-all duration-300 ${
        scrolled
          ? 'h-10 w-10 bg-white shadow-soft border border-ink-100'
          : 'h-12 w-12 bg-white/90 backdrop-blur-sm shadow-glass border border-white/60'
      }`}>
        <img
          src={images.source.logo}
          alt="APMC Nandgaon official logo"
          className="h-full w-full object-contain"
          loading="eager"
          decoding="async"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      </span>
      <span className={lang === 'mr' ? 'leading-[1.4]' : 'leading-tight'}>
        <span className={`block font-semibold transition-all duration-300 ${
          lang === 'mr' ? 'font-marathi' : ''
        } ${scrolled ? 'text-[14px] text-forest-900' : 'text-[15px] text-forest-900'}`}>
          {lang === 'mr' ? site.nameMr : site.nameEn}
        </span>
        {lang === 'mr' && (
          <span className="block text-[11px] text-ink-400 tracking-wide">{site.nameEn}</span>
        )}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 inset-x-0 z-50">
      <OfficialsBand />

      {/* Main nav bar */}
      <motion.div
        animate={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(16px)',
          boxShadow: scrolled
            ? '0 4px 24px -4px rgba(15,78,48,0.12), 0 1px 2px rgba(15,78,48,0.06)'
            : '0 1px 0 rgba(15,78,48,0.08)',
        }}
        transition={{ duration: 0.3 }}
        className="border-b border-forest-100/60"
      >
        <div className="container-x px-3 sm:px-6">
          <nav className="flex items-center justify-between py-2 gap-4">
            <Logo lang={lang} scrolled={scrolled} />

            {/* Desktop nav */}
            <ul className="hidden lg:flex items-stretch">
              {navigation.map((item) => (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenMenu(item.id)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-4 py-5 text-sm font-medium border-b-2 transition-all duration-200 ${
                        isActive
                          ? 'border-forest-600 text-forest-800 font-semibold'
                          : 'border-transparent text-ink-600 hover:text-forest-800 hover:border-forest-300'
                      }`
                    }
                  >
                    <span className={lang === 'mr' ? 'font-marathi' : ''}>{t(item)}</span>
                    {item.children && (
                      <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${openMenu === item.id ? 'rotate-180 text-forest-600' : 'text-ink-400'}`} />
                    )}
                  </NavLink>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && openMenu === item.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full w-60 bg-white/95 backdrop-blur-md border border-ink-100 shadow-card rounded-xl z-50 overflow-hidden mt-1"
                      >
                        {item.children.map((child, i) => (
                          <Link
                            key={i}
                            to={child.to}
                            onClick={() => setOpenMenu(null)}
                            className="block px-4 py-2.5 text-sm text-ink-700 hover:bg-forest-50 hover:text-forest-800 border-b border-ink-50 last:border-b-0 transition-colors"
                          >
                            <span className={lang === 'mr' ? 'font-marathi' : ''}>{t(child)}</span>
                            {lang === 'mr' && (
                              <span className="block text-[11px] text-ink-400 mt-0.5">{child.en}</span>
                            )}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2.5">
              {/* Language toggle — desktop */}
              <div className="hidden lg:block">
                <LangToggle lang={lang} setLang={setLang} />
              </div>

              <Link
                to="/tokens"
                className="hidden md:inline-flex items-center gap-1.5 bg-forest-800 hover:bg-forest-700 text-white px-4 py-2 text-sm font-semibold rounded-full shadow-glow-green hover:shadow-[0_8px_32px_-8px_rgba(15,78,48,0.5)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className={lang === 'mr' ? 'font-marathi text-[13px]' : ''}>
                  {lang === 'mr' ? 'लिलाव टोकन' : 'Auction Tokens'}
                </span>
              </Link>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden grid place-items-center h-9 w-9 rounded-xl border border-ink-200/80 bg-white/80 backdrop-blur-sm hover:bg-forest-50 transition-colors"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X className="h-5 w-5 text-forest-800" />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu className="h-5 w-5 text-ink-700" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>
      </motion.div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-y-0 right-0 w-80 max-w-full z-40 bg-white/97 backdrop-blur-xl shadow-[−8px_0_32px_rgba(0,0,0,0.12)] border-l border-ink-100 overflow-y-auto"
            style={{ top: 0, paddingTop: '80px' }}
          >
            <div className="px-4 py-4">
              {/* Language toggle — mobile */}
              <div className="flex justify-center mb-5 pb-4 border-b border-ink-100">
                <LangToggle lang={lang} setLang={setLang} />
              </div>

              <ul className="space-y-1">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.to}
                      className="flex items-baseline gap-3 px-3 py-3 rounded-xl hover:bg-forest-50 transition-colors"
                    >
                      <span className={`text-base font-semibold text-ink-900 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                        {t(item)}
                      </span>
                      {lang === 'mr' && (
                        <span className="text-xs text-ink-400">{item.en}</span>
                      )}
                    </Link>
                    {item.children && (
                      <ul className="pl-4 space-y-0.5 mb-2">
                        {item.children.map((child, i) => (
                          <li key={i}>
                            <Link
                              to={child.to}
                              className="block px-3 py-2 rounded-lg hover:bg-forest-50 transition-colors"
                            >
                              <span className={`text-sm text-ink-700 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                                {t(child)}
                              </span>
                              {lang === 'mr' && (
                                <span className="block text-[11px] text-ink-400">{child.en}</span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>

              <Link
                to="/tokens"
                className="mt-5 flex items-center justify-center gap-2 bg-forest-800 hover:bg-forest-700 text-white px-4 py-3 text-sm font-semibold rounded-full w-full transition-colors shadow-glow-green"
              >
                <span className={lang === 'mr' ? 'font-marathi' : ''}>
                  {lang === 'mr' ? 'लिलाव टोकन' : 'Auction Tokens'}
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-30 bg-forest-950/40 backdrop-blur-[2px]"
            style={{ top: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </header>
  );
}
