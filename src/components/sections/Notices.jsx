import { motion } from 'framer-motion';
import { Bell, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { notices } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

export default function Notices() {
  const { lang, t } = useLang();
  // Newest first — ISO `YYYY-MM-DD` strings sort lexicographically.
  const sortedNotices = [...notices].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section id="notices" className="py-10 lg:py-14 bg-gradient-to-b from-canvas-50 to-white">
      <div className="container-x px-5 sm:px-8 lg:px-12">
        {/* Section heading — compact */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-between gap-4 mb-6"
        >
          <div>
            <p className="section-eyebrow mb-1">
              {lang === 'mr' ? 'सूचना व अपडेट्स · Notices & Updates' : 'Notices & Updates'}
            </p>
            <h2 className={`text-2xl sm:text-3xl font-bold text-forest-900 ${
              lang === 'mr' ? 'font-marathi leading-[1.4]' : 'font-display leading-tight'
            }`}>
              {lang === 'mr' ? 'ताज्या घडामोडी' : 'Latest News & Notices'}
            </h2>
            <div className="h-[3px] mt-1.5 w-20 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          </div>
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-forest-700/40 text-forest-800 px-4 py-2 text-xs font-semibold hover:bg-forest-50 hover:border-forest-600 transition-all duration-200 shrink-0"
          >
            <Bell className="h-3.5 w-3.5" />
            <span>Subscribe</span>
          </Link>
        </motion.div>

        {/* Zig-zag timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-forest-200 via-harvest-200 to-transparent hidden lg:block" />

          <div className="space-y-6">
            {sortedNotices.map((n, i) => {
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`lg:grid lg:grid-cols-2 lg:gap-8 items-center ${isLeft ? '' : 'lg:direction-rtl'}`}
                >
                  {/* Card */}
                  <div className={`${isLeft ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
                    <div className={`relative bg-white rounded-2xl border border-ink-100 p-5 shadow-soft hover:shadow-card hover:border-forest-200 transition-all duration-300 group ${
                      isLeft ? 'lg:mr-6' : 'lg:ml-6'
                    }`}>
                      {/* Date chip */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 bg-forest-50 border border-forest-100 text-forest-700 text-[11px] font-medium rounded-full px-3 py-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(n.date)}
                        </span>
                        <span className={`inline-block bg-harvest-100 text-harvest-800 text-[11px] px-2.5 py-1 rounded-full border border-harvest-200 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                          {t(n.tag)}
                        </span>
                      </div>

                      {/* Title */}
                      <p className={`text-sm font-semibold text-ink-900 leading-snug ${lang === 'mr' ? 'font-marathi' : ''}`}>
                        {lang === 'mr' ? n.titleMr : (n.titleEn || n.titleMr)}
                      </p>

                      {/* Timeline dot on lg */}
                      <div className={`hidden lg:block absolute top-1/2 -translate-y-1/2 ${
                        isLeft ? '-right-[29px]' : '-left-[29px]'
                      } h-4 w-4 rounded-full bg-white border-2 border-forest-400 shadow-sm`} />
                    </div>
                  </div>

                  {/* Spacer for the other column */}
                  <div className={`hidden lg:block ${isLeft ? 'lg:col-start-2' : 'lg:col-start-1'}`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
