import { motion } from 'framer-motion';
import {
  Wallet, Scale, Droplet, Sparkles, MessageCircle,
  Cpu, FileSpreadsheet, Smartphone, Construction, BadgeCheck,
} from 'lucide-react';
import { facilities } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

const iconMap = {
  CashPayment: Wallet, Scale, Droplet, Sparkles, MessageCircle,
  Cpu, FileSpreadsheet, Smartphone, Construction, BadgeCheck,
};

export default function Facilities({ limit }) {
  const { lang, t } = useLang();
  const items = limit ? facilities.slice(0, limit) : facilities;

  return (
    <section id="facilities" className="py-10 lg:py-14 bg-gradient-to-b from-canvas-50 to-white">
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
            {lang === 'mr' ? 'ठळक वैशिष्ट्ये · Facilities & Highlights' : 'Facilities & Highlights'}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? 'बाजार समितीचे ठळक वैशिष्ट्ये' : 'Key Features of APMC Nandgaon'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {items.map((f, i) => {
            const Icon = iconMap[f.icon] || BadgeCheck;
            // Every 5th card gets the dark accent
            const isAccent = (i + 1) % 5 === 0;

            return (
              <motion.div
                key={f.en}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (i % 5) * 0.06 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`rounded-2xl p-5 border transition-shadow duration-300 cursor-default ${
                  isAccent
                    ? 'bg-forest-900 border-forest-800 text-white shadow-glow-green'
                    : 'bg-white border-ink-100 shadow-soft hover:shadow-card hover:border-forest-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`grid place-items-center h-10 w-10 rounded-xl shrink-0 ${
                    isAccent ? 'bg-harvest-500/20 text-harvest-300' : 'bg-forest-50 text-forest-700'
                  }`}>
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className={`text-[11px] font-bold tabular-nums ${
                    isAccent ? 'text-white/30' : 'text-ink-200'
                  }`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className={`text-sm font-semibold leading-snug ${
                  lang === 'mr' ? 'font-marathi' : ''
                } ${isAccent ? 'text-white' : 'text-ink-900'}`}>
                  {t(f)}
                </h3>

                <div className={`mt-3 pt-3 border-t text-xs ${
                  isAccent ? 'border-forest-800 text-white/55' : 'border-ink-100 text-ink-500'
                }`}>
                  <p className={lang === 'mr' ? 'font-marathi' : ''}>{t(f.note)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
