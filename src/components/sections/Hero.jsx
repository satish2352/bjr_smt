import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, MapPin } from 'lucide-react';
import { site, marketRates, heroStats } from '../../data/content';
import { images } from '../../data/images';
import { useLang } from '../../context/LanguageContext';

// Duplicate for seamless marquee loop
const marqueeItems = [...marketRates, ...marketRates];

export default function Hero() {
  const { lang, t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Top rate for featured card
  const topRate = marketRates[0];

  return (
    <section id="home" ref={ref}>
      {/* ── Main hero panel ─────────────────────────────────────────────── */}
      <div className="relative overflow-hidden grain-overlay" style={{ minHeight: '420px' }}>
        {/* Parallax background image */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 w-full h-[130%] -top-[15%]"
        >
          <img
            src={images.source.marketOffice}
            alt="APMC Nandgaon market office · नांदगाव बाजार कार्यालय"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
            onError={(e) => {
              if (!e.currentTarget.dataset.fallback) {
                e.currentTarget.dataset.fallback = '1';
                e.currentTarget.src = 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&q=80&auto=format&fit=crop';
              }
            }}
          />
        </motion.div>

        {/* Multi-layer LIGHT overlay — lighter so the photo shows through.
            Left stop is just dense enough to keep the dark headline readable. */}
        <div className="absolute inset-0 bg-gradient-to-r from-canvas-50/60 via-canvas-50/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas-50/25 via-transparent to-transparent" />

        {/* Gold shimmer accent top */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-harvest-500/80 to-transparent" />

        {/* Floating particle dots (decorative) — darker on light bg */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-harvest-600/25"
              style={{
                width: 4 + i * 3,
                height: 4 + i * 3,
                left: `${15 + i * 16}%`,
                top: `${20 + (i % 3) * 20}%`,
              }}
              animate={{ y: [0, -12, 0], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7 }}
            />
          ))}
        </div>

        {/* Hero content */}
        <motion.div
          style={{ minHeight: '520px', y: contentY, opacity }}
          className="relative flex flex-col justify-center container-x px-5 sm:px-8 lg:px-12"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center py-10 lg:py-14">
            {/* Left: headline */}
            <div className="lg:col-span-7">
              {/* Government badge */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-white/85 border border-harvest-400/60 text-harvest-800 text-[11px] font-semibold rounded-full px-4 py-1.5 mb-5 backdrop-blur-sm shadow-soft"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-harvest-600 animate-pulse" />
                <span className={lang === 'mr' ? 'font-marathi' : ''}>
                  {lang === 'mr' ? 'महाराष्ट्र शासन · कृषि विभाग' : 'Government of Maharashtra · Agriculture Dept.'}
                </span>
              </motion.div>

              {/* Main headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ textShadow: '0 1px 2px rgba(255,255,255,0.6)' }}
                className={`text-4xl sm:text-5xl lg:text-6xl text-forest-900 font-bold tracking-tight ${
                  lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-[1.12]'
                }`}
              >
                {lang === 'mr' ? (
                  <>
                    कृषी उत्पन्न{' '}
                    <span className="relative inline-block">
                      <span className="text-gradient-gold">बाजार समिती</span>
                    </span>
                    {', नांदगाव'}
                  </>
                ) : (
                  <>
                    Agricultural{' '}
                    <span className="relative">
                      <span className="text-gradient-gold">Market Committee</span>
                      <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.7, delay: 0.8 }}
                        style={{ transformOrigin: 'left' }}
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-harvest-400 to-harvest-200/30 rounded"
                      />
                    </span>
                    {', Nandgaon'}
                  </>
                )}
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className={`mt-4 text-ink-700 text-base sm:text-lg ${lang === 'mr' ? 'font-marathi' : ''}`}
              >
                {t(site.tagline)}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  to="/rates"
                  className="btn-gold group"
                >
                  <TrendingUp className="h-4 w-4" />
                  <span className={lang === 'mr' ? 'font-marathi' : ''}>
                    {lang === 'mr' ? 'आजचे दर पहा' : "Today's Rates"}
                  </span>
                  <ArrowRight className="h-4 w-4 -translate-x-1 group-hover:translate-x-0 transition-transform" />
                </Link>
                <Link
                  to="/tokens"
                  className="inline-flex items-center gap-2 rounded-full border border-forest-700/40 bg-white/80 backdrop-blur-sm text-forest-800 px-6 py-3 text-sm font-semibold hover:bg-white hover:border-forest-600 hover:-translate-y-0.5 transition-all duration-200 shadow-soft"
                >
                  <span className={lang === 'mr' ? 'font-marathi' : ''}>
                    {lang === 'mr' ? 'लिलाव टोकन' : 'Auction Tokens'}
                  </span>
                </Link>
              </motion.div>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="mt-10 flex flex-wrap gap-6"
              >
                {heroStats.map((s, i) => (
                  <div key={i} className="text-center">
                    <p className={`text-2xl font-bold text-harvest-700 ${lang === 'mr' ? '' : 'font-display'}`}>{s.value}</p>
                    <p className={`text-[11px] text-ink-500 mt-0.5 ${lang === 'mr' ? 'font-marathi' : ''}`}>{t(s.label)}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: floating mini-cards */}
            <div className="lg:col-span-5 hidden lg:flex flex-col gap-4 items-end">
              {/* Top rate card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="animate-float w-56 bg-white/85 backdrop-blur-md border border-ink-200/70 rounded-2xl p-4 shadow-card"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
                    {lang === 'mr' ? 'आजचा दर' : "Today's Rate"}
                  </span>
                </div>
                <p className={`text-forest-900 font-semibold text-sm ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {topRate.icon} {lang === 'mr' ? topRate.mr : topRate.en}
                </p>
                <p className="text-harvest-700 text-2xl font-bold mt-1">
                  ₹{topRate.modal.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-ink-500">{lang === 'mr' ? 'प्रति क्विंटल' : 'per quintal'}</p>
              </motion.div>

              {/* Sub-yards chip */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="animate-float-delay w-52 bg-forest-900 text-white border border-forest-800 rounded-2xl p-4 shadow-card"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-3.5 w-3.5 text-harvest-400" />
                  <span className="text-[10px] uppercase tracking-widest text-white/65 font-semibold">
                    {lang === 'mr' ? 'बाजार आवार' : 'Market Yards'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['नांदगाव', 'बोलठाण', 'न्यायडोंगरी', 'वेहेळगाव'].map((name) => (
                    <span key={name} className="font-marathi text-[11px] bg-white/10 text-white px-2.5 py-1 rounded-full border border-white/15">
                      {name}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Founded card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="animate-float-slow w-44 bg-harvest-50 border border-harvest-300 rounded-2xl p-3 shadow-card"
              >
                <p className="text-[10px] uppercase tracking-widest text-harvest-700 font-semibold mb-1">
                  {lang === 'mr' ? 'स्थापना' : 'Est.'}
                </p>
                <p className="text-harvest-800 text-3xl font-bold font-display">1948</p>
                <p className={`text-ink-600 text-[11px] mt-0.5 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {lang === 'mr' ? '७५+ वर्षे सेवा' : '75+ years of service'}
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Live rates marquee ticker ────────────────────────────────────── */}
      <div className="relative bg-forest-900 border-y border-forest-800 overflow-hidden">
        {/* Label */}
        <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center bg-harvest-500 text-forest-950 text-[11px] font-bold uppercase tracking-wider px-4 gap-2 shadow-[4px_0_12px_rgba(0,0,0,0.2)]">
          <span className="h-2 w-2 rounded-full bg-forest-900 animate-pulse" />
          <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? 'आजचे दर' : 'Live Rates'}</span>
        </div>
        <div
          className="flex gap-10 py-3 pl-40 animate-marquee whitespace-nowrap mask-fade-x"
          aria-hidden="true"
        >
          {marqueeItems.map((r, i) => (
            <span key={i} className="inline-flex items-baseline gap-2 text-sm">
              <span className="text-base">{r.icon}</span>
              <span className={`text-white/80 ${lang === 'mr' ? 'font-marathi' : ''}`}>{t(r)}</span>
              <span className="font-bold text-harvest-400">₹{r.modal.toLocaleString('en-IN')}</span>
              <span className="text-[10px] text-white/40">{lang === 'mr' ? '/क्विंटल' : '/qtl'}</span>
              <span className="text-white/20 ml-2">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
