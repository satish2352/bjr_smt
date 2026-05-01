import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, ShieldCheck, Ribbon } from 'lucide-react';
import { chairmanTenure, viceChairmanTenure } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

const tabs = [
  { id: 'chairman', mr: 'सभापती कार्यकाळ', en: 'Chairmen since 1949', icon: Crown, data: chairmanTenure },
  { id: 'vice', mr: 'उपसभापती कार्यकाळ', en: 'Vice-Chairmen since 1962', icon: ShieldCheck, data: viceChairmanTenure },
];

export default function Tenure() {
  const { lang } = useLang();
  const [active, setActive] = useState('chairman');
  const [showAll, setShowAll] = useState(false);
  const current = tabs.find((t) => t.id === active);

  const visibleRows = showAll ? current.data : current.data.slice(-15).reverse();

  return (
    <section id="tenure" className="py-10 lg:py-14">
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
            {lang === 'mr' ? 'नेतृत्व परंपरा · Leadership Heritage' : 'Leadership Heritage'}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? 'सभापती व उपसभापती कार्यकाळ' : 'Chairman & Vice-Chairman Tenure'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          <p className="text-sm text-ink-500 mt-2">A chronology of elected leaders since 1949</p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex gap-2 mb-8 w-fit"
        >
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                onClick={() => { setActive(t.id); setShowAll(false); }}
                aria-pressed={isActive}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-forest-900 text-white shadow-glow-green'
                    : 'bg-white border border-ink-200 text-ink-700 hover:bg-forest-50 hover:border-forest-300 shadow-soft'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? t.mr : t.en}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Card grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
          >
            {visibleRows.map((p, i) => (
              <motion.div
                key={p.sn}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: (i % 4) * 0.04 }}
                className={`relative rounded-2xl border p-4 transition-shadow duration-300 ${
                  p.current
                    ? 'bg-gradient-to-br from-harvest-50 to-harvest-100/50 border-harvest-300 shadow-glow-gold'
                    : 'bg-white border-ink-100 shadow-soft hover:shadow-card hover:border-forest-200'
                }`}
              >
                {/* Current ribbon */}
                {p.current && (
                  <div className="absolute top-3 right-3">
                    <span className={`inline-flex items-center gap-1 bg-harvest-500 text-forest-950 text-[10px] font-bold px-2 py-0.5 rounded-full ${lang === 'mr' ? 'font-marathi' : ''}`}>
                      {lang === 'mr' ? 'विद्यमान' : 'Current'}
                    </span>
                  </div>
                )}

                {/* Serial number */}
                <div className={`text-xs font-bold tabular-nums mb-2 ${p.current ? 'text-harvest-700' : 'text-ink-300'}`}>
                  #{p.sn}
                  {p.admin && (
                    <span className="ml-1 text-[9px] bg-ink-100 text-ink-500 px-1.5 py-0.5 rounded uppercase">Admin</span>
                  )}
                </div>

                {/* Name */}
                <p className={`font-marathi text-sm font-bold text-ink-900 leading-snug mb-2 pr-16 ${p.current ? 'text-forest-900' : ''}`}>
                  {p.name}
                </p>

                {/* Village */}
                <p className="font-marathi text-[11px] text-ink-500 mb-3">{p.village}</p>

                {/* Tenure range */}
                <div className={`text-xs tabular-nums font-mono rounded-lg px-3 py-2 ${
                  p.current ? 'bg-harvest-500/20 text-harvest-800' : 'bg-ink-50 text-ink-600'
                }`}>
                  {p.from}
                  <span className="mx-1 text-ink-400">→</span>
                  {p.to === 'Present'
                    ? <span className={`font-semibold ${p.current ? 'text-forest-800' : 'text-forest-700'} ${lang === 'mr' ? 'font-marathi font-normal' : ''}`}>
                        {lang === 'mr' ? 'विद्यमान' : 'Present'}
                      </span>
                    : p.to}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Show all / show less */}
        {!showAll && current.data.length > 15 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="btn-ghost"
            >
              <span className={lang === 'mr' ? 'font-marathi' : ''}>
                {lang === 'mr' ? `सर्व ${current.data.length} नेते पहा` : `Show all ${current.data.length} leaders`}
              </span>
            </button>
          </div>
        )}
        {showAll && (
          <div className="mt-6 text-center">
            <button onClick={() => setShowAll(false)} className="btn-ghost">
              <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? 'अलीकडील दाखवा' : 'Show recent only'}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
