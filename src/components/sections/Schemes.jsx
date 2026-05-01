import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe2, HandCoins, BookOpen, Ship, Wallet, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { schemes } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

const iconMap = {
  nam: Globe2,
  pledge: HandCoins,
  booklet: BookOpen,
  sea: Ship,
  pension: Wallet,
};

export default function Schemes() {
  const { lang, t } = useLang();
  const [active, setActive] = useState(schemes[0].id);
  const current = schemes.find((s) => s.id === active);

  return (
    <section id="schemes" className="py-10 lg:py-14">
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
            {lang === 'mr' ? 'शासकीय योजना · Government Schemes' : 'Government Schemes'}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? 'शेतकऱ्यांसाठी एकत्रित योजनांचा मंच' : 'A Unified Hub of Schemes for Farmers'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          <p className="text-sm text-ink-500 mt-3">
            A unified hub of schemes available through APMC Nandgaon
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Scheme tab list */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <ul className="space-y-2">
              {schemes.map((s, i) => {
                const Icon = iconMap[s.id];
                const isActive = active === s.id;
                return (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                  >
                    <button
                      onClick={() => setActive(s.id)}
                      aria-pressed={isActive}
                      className={`w-full text-left flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-250 ${
                        isActive
                          ? 'bg-forest-900 text-white shadow-glow-green'
                          : 'bg-white border border-ink-100 text-ink-800 hover:bg-forest-50 hover:border-forest-200 shadow-soft'
                      }`}
                    >
                      <span className={`grid place-items-center h-10 w-10 rounded-xl shrink-0 transition-colors ${
                        isActive ? 'bg-harvest-500/20 text-harvest-300' : 'bg-forest-100 text-forest-700'
                      }`}>
                        <Icon className="h-5 w-5" strokeWidth={2.2} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold leading-snug ${
                          lang === 'mr' ? 'font-marathi' : ''
                        } ${isActive ? 'text-white' : 'text-ink-900'}`}>
                          {t(s)}
                        </p>
                      </div>
                      <ArrowRight className={`h-4 w-4 shrink-0 transition-all ${
                        isActive ? 'text-harvest-300 translate-x-0.5' : 'text-ink-300'
                      }`} />
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Scheme detail panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-2xl border border-ink-100 overflow-hidden shadow-card h-full"
              >
                {/* Header */}
                <div className="bg-gradient-to-br from-forest-900 to-forest-800 px-6 py-5">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center h-11 w-11 rounded-xl bg-harvest-500/20 border border-harvest-400/30">
                      {(() => { const Icon = iconMap[current.id]; return <Icon className="h-6 w-6 text-harvest-300" strokeWidth={2} />; })()}
                    </span>
                    <p className={`text-lg font-semibold text-white ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                      {t(current)}
                    </p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className={`text-base text-ink-700 leading-relaxed ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {t(current.summary)}
                  </p>

                  <div className="mt-6">
                    <p className={`text-xs uppercase tracking-[0.18em] font-semibold text-harvest-600 mb-4 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                      {lang === 'mr' ? 'मुख्य फायदे / Key Benefits' : 'Key Benefits'}
                    </p>
                    <ul className="space-y-3">
                      {current.benefits.map((b, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.06 }}
                          className="flex items-start gap-3"
                        >
                          <span className="grid place-items-center h-5 w-5 rounded-full bg-forest-800 text-white shrink-0 mt-0.5">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          <span className={`text-sm text-ink-800 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                            {t(b)}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3 pt-5 border-t border-ink-100">
                    <Link to="/contact" className="btn-primary">
                      <span className={lang === 'mr' ? 'font-marathi' : ''}>
                        {lang === 'mr' ? 'अर्ज विचारा' : 'Enquire'}
                      </span>
                    </Link>
                    <Link to="/tokens" className="btn-ghost">
                      <span className={lang === 'mr' ? 'font-marathi' : ''}>
                        {lang === 'mr' ? 'फॉर्म डाउनलोड करा' : 'Download forms'}
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
