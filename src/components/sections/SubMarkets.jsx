import { motion } from 'framer-motion';
import { MapPin, Phone, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { subMarkets } from '../../data/content';
import { images } from '../../data/images';
import { useLang } from '../../context/LanguageContext';

const yardAltText = {
  nandgaon: 'Nandgaon main market',
  bolthan: 'Bolthan sub-market',
  nyaydongri: 'Nyaydongri sub-market',
  vehelgaon: 'Vehelgaon branch',
};

const numerals = ['१', '२', '३', '४'];

// 4 gradient combinations for the hero cards
const cardGradients = [
  'from-forest-700 to-forest-950',
  'from-forest-800 via-harvest-700/20 to-forest-800',
  'from-harvest-600/80 to-forest-900',
  'from-forest-700 via-forest-900 to-harvest-700/30',
];

export default function SubMarkets({ compact = false }) {
  const { lang, t } = useLang();

  // ── Compact rendering for home page ──────────────────────────────────
  if (compact) {
    return (
      <section id="markets" className="py-10 lg:py-14">
        <div className="container-x px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="flex items-end justify-between gap-4 mb-6"
          >
            <div>
              <p className="section-eyebrow mb-1">
                {lang === 'mr' ? 'बाजार आवार · Market Yards' : 'Market Yards'}
              </p>
              <h2 className={`text-2xl sm:text-3xl font-bold text-forest-900 ${
                lang === 'mr' ? 'font-marathi leading-[1.4]' : 'font-display leading-tight'
              }`}>
                {lang === 'mr' ? 'मुख्य बाजार आणि उपबाजार' : 'Main Yard and Sub-Yards'}
              </h2>
              <div className="h-[3px] mt-1.5 w-20 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
            </div>
            <Link
              to="/about"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-900 transition shrink-0"
            >
              {lang === 'mr' ? 'अधिक माहिती' : 'More details'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          {/* 4 yards in a horizontal row of compact cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {subMarkets.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="bg-white rounded-xl border border-ink-100 overflow-hidden shadow-soft hover:shadow-card hover:border-forest-200 hover:-translate-y-0.5 transition-all duration-300 group"
              >
                {/* Image with numeric badge */}
                <div className="relative h-24 sm:h-28 overflow-hidden">
                  <img
                    src={images.yards[m.id] || images.yards.nandgaon}
                    alt={yardAltText[m.id] || `${m.en} market yard`}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      if (!e.currentTarget.dataset.fallback) {
                        e.currentTarget.dataset.fallback = '1';
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=800&q=80&auto=format&fit=crop';
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-forest-900/15 to-transparent" />
                  {/* Number badge */}
                  <div className="absolute top-2 left-2 bg-harvest-500 text-forest-950 font-marathi font-bold text-sm h-7 w-7 rounded-full flex items-center justify-center shadow">
                    {numerals[i]}
                  </div>
                  {/* Role chip */}
                  <span className={`absolute top-2 right-2 text-[10px] bg-white/85 backdrop-blur text-forest-800 px-2 py-0.5 rounded-full ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {t(m.role)}
                  </span>
                </div>

                {/* Body — minimal */}
                <div className="p-3 sm:p-4">
                  <h3 className={`text-sm sm:text-base font-semibold text-ink-900 leading-snug ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {t(m)}
                  </h3>
                  {m.phone && (
                    <a
                      href={`tel:${m.phone}`}
                      className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-forest-700 hover:text-forest-900 transition tabular-nums"
                    >
                      <Phone className="h-3 w-3" />
                      {m.phone}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ── Spacious rendering for /about and full pages ────────────────────
  return (
    <section id="markets" className="py-10 lg:py-14">
      <div className="container-x px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-6"
        >
          <p className="section-eyebrow mb-2">
            {lang === 'mr' ? 'बाजार आवार · Market Yards' : 'Market Yards'}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? 'मुख्य बाजार आणि उपबाजार' : 'Main Yard and Sub-Yards'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          <p className="text-sm text-ink-500 mt-3">Main yard and sub-yards under APMC Nandgaon</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {subMarkets.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className={`rounded-2xl overflow-hidden bg-gradient-to-br ${cardGradients[i]} text-white shadow-glow-green transition-shadow duration-300 hover:shadow-[0_16px_48px_-12px_rgba(15,78,48,0.5)]`}
            >
              {/* Image header */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={images.yards[m.id] || images.yards.nandgaon}
                  alt={yardAltText[m.id] || `${m.en} market yard`}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-50 transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = '1';
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1200&q=80&auto=format&fit=crop';
                    }
                  }}
                />
                {/* Overlay gradient on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Numbered overlay badge */}
                <div className="absolute top-4 left-4 bg-harvest-500 text-forest-950 font-marathi font-bold text-2xl h-12 w-12 rounded-full flex items-center justify-center shadow-glow-gold">
                  {numerals[i]}
                </div>

                {/* Role chip */}
                <div className="absolute top-4 right-4">
                  <span className={`inline-block bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs px-3 py-1 rounded-full ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {t(m.role)}
                  </span>
                </div>

                {/* Name overlay at bottom of image */}
                <div className="absolute inset-x-0 bottom-0 px-5 pb-4">
                  <h3 className={`text-xl font-bold text-white leading-snug ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                    {t(m)}
                  </h3>
                </div>
              </div>

              {/* Content body */}
              <div className="p-5 space-y-3">
                {/* Description */}
                <p className={`text-sm text-white/80 leading-relaxed ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {t(m.note)}
                </p>

                {/* Meta info */}
                <div className="space-y-2">
                  {m.notification !== '—' && (
                    <div className="flex items-center gap-2 text-xs text-white/65">
                      <Calendar className="h-3.5 w-3.5 text-harvest-300 shrink-0" />
                      <span>{lang === 'mr' ? 'अधिसूचना: ' : 'Notification: '}{m.notification}</span>
                    </div>
                  )}
                  {(m.landMr || m.landEn) && (
                    <div className="flex items-start gap-2 text-xs text-white/65">
                      <MapPin className="h-3.5 w-3.5 text-harvest-300 shrink-0 mt-0.5" />
                      <span className={lang === 'mr' ? 'font-marathi' : ''}>
                        {lang === 'mr' ? m.landMr : (m.landEn || m.landMr)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-start gap-2 text-xs text-white/65">
                    <MapPin className="h-3.5 w-3.5 text-harvest-300 shrink-0 mt-0.5" />
                    <span className={lang === 'mr' ? 'font-marathi' : ''}>
                      {lang === 'mr' ? m.addressMr : (m.addressEn || m.addressMr)}
                    </span>
                  </div>
                  {m.phone && (
                    <div className="flex items-center gap-2 text-xs">
                      <Phone className="h-3.5 w-3.5 text-harvest-300 shrink-0" />
                      <a href={`tel:${m.phone}`} className="text-harvest-200 hover:text-white transition-colors">{m.phone}</a>
                    </div>
                  )}
                </div>

                {/* Commodities */}
                <div className="pt-2 border-t border-white/10">
                  <p className="text-[10px] uppercase tracking-wider text-white/40 mb-2">
                    {lang === 'mr' ? 'प्रमुख शेतमाल:' : 'Primary Commodities:'}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {m.primaryCommodities.map((c) => (
                      <span
                        key={c}
                        className="font-marathi text-[11px] px-2.5 py-1 bg-white/12 border border-white/15 text-white/85 rounded-full"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
