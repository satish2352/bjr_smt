import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { marketRates } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

export default function MarketRates({ limit, featured = false }) {
  const { lang, t } = useLang();
  const [query, setQuery] = useState('');

  const sourceRates = limit ? marketRates.slice(0, limit) : marketRates;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sourceRates;
    return sourceRates.filter(
      (r) =>
        r.mr.includes(q) ||
        r.en.toLowerCase().includes(q) ||
        String(r.max).includes(q) ||
        String(r.modal).includes(q),
    );
  }, [query, sourceRates]);

  const topRate = marketRates[0];

  return (
    <section
      id="rates"
      className={
        featured
          ? 'py-12 lg:py-16 relative bg-gradient-to-b from-canvas-100 via-white to-canvas-50 border-y-4 border-harvest-400/40'
          : 'py-10 lg:py-14 bg-gradient-to-b from-white to-canvas-50'
      }
    >
      {/* Featured ribbon — top-of-section accent indicating "main service" */}
      {featured && (
        <div className="absolute -top-px inset-x-0 h-1 bg-gradient-to-r from-transparent via-harvest-400 to-transparent" />
      )}
      <div className="container-x px-5 sm:px-8 lg:px-12">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className={
            featured
              ? 'flex flex-col items-center text-center gap-3 mb-8'
              : 'flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8'
          }
        >
          <div className={featured ? 'max-w-2xl' : ''}>
            <p className={`section-eyebrow mb-2 ${featured ? 'text-harvest-700' : ''}`}>
              {lang === 'mr' ? 'शेतमाल दर' : 'Market Rates'}
            </p>
            <h2 className={`font-bold text-forest-900 text-2xl sm:text-3xl ${
              lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
            }`}>
              {lang === 'mr' ? 'शेतमाल बाजार दर' : 'Agricultural Market Rates'}
            </h2>
            <div
              className={`h-[3px] mt-3 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-harvest-600 ${
                featured ? 'mx-auto' : ''
              }`}
            />
            <p className={`text-sm text-ink-500 mt-3 ${featured ? 'text-base' : ''}`}>
              {lang === 'mr'
                ? (featured
                    ? 'दैनंदिन बाजार दर — पारदर्शक, विश्वासार्ह आणि अद्ययावत'
                    : 'Market Rates — ₹ प्रति क्विंटल')
                : (featured
                    ? 'Daily commodity prices — transparent, trusted, and updated after every auction'
                    : 'Market Rates — ₹ per quintal')}
            </p>
          </div>
          {!limit && (
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'mr' ? 'शेतमाल शोधा… Search' : 'Search commodity…'}
                className="w-full bg-white border border-ink-200 rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-500/15 transition shadow-sm"
                aria-label="Search commodity rates"
              />
            </div>
          )}
        </motion.div>

        {featured ? (
          /* ── Compact ticker board (homepage) ──────────────────────────── */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-ink-200 bg-white shadow-soft overflow-hidden"
          >
            {/* Column headers — small, only on sm+ */}
            <div className="hidden sm:grid grid-cols-2 bg-canvas-100 border-b border-ink-200 text-[10px] uppercase tracking-wider text-ink-500 font-semibold">
              {[0, 1].map((c) => (
                <div key={c} className={`grid grid-cols-[auto_1fr_auto_auto] gap-3 px-4 py-2 items-center ${c === 1 ? 'border-l border-ink-200' : ''}`}>
                  <span className="w-6" />
                  <span className={lang === 'mr' ? 'font-marathi normal-case' : ''}>
                    {lang === 'mr' ? 'शेतमाल' : 'Commodity'}
                  </span>
                  <span className="text-right">
                    {lang === 'mr' ? 'सर्वसाधारण' : 'Modal'}
                  </span>
                  <span className="text-right text-harvest-700">
                    {lang === 'mr' ? 'कमाल' : 'Max'}
                  </span>
                </div>
              ))}
            </div>

            {/* Two-column dense rows */}
            <div className="grid sm:grid-cols-2">
              {filtered.map((r, i) => (
                <div
                  key={r.en}
                  className={`grid grid-cols-[auto_1fr_auto_auto] gap-3 px-4 py-2.5 items-center border-b border-ink-100 hover:bg-canvas-50 transition-colors ${
                    i % 2 === 1 ? 'sm:border-l sm:border-ink-200' : ''
                  }`}
                >
                  <span className="text-xl">{r.icon}</span>
                  <div className="min-w-0">
                    <p className={`text-sm text-ink-900 truncate ${lang === 'mr' ? 'font-marathi' : 'font-medium'}`}>
                      {t(r)}
                    </p>
                  </div>
                  <span className="text-base font-bold text-forest-800 tabular-nums">
                    ₹{r.modal.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] font-semibold text-harvest-700 tabular-nums whitespace-nowrap">
                    ₹{r.max.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer row — view-all link */}
            <Link
              to="/rates"
              className="flex items-center justify-center gap-2 bg-forest-50 hover:bg-forest-100 text-forest-800 px-4 py-2.5 text-sm font-semibold transition-colors border-t border-ink-200"
            >
              <TrendingUp className="h-4 w-4" />
              <span className={lang === 'mr' ? 'font-marathi' : ''}>
                {lang === 'mr' ? 'सर्व १६ शेतमाल पहा →' : 'View all 16 commodities →'}
              </span>
            </Link>
          </motion.div>
        ) : (
          /* ── Spacious card grid (full /rates page) ────────────────────── */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((r, i) => (
              <motion.div
                key={r.en}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl border border-ink-100 p-5 shadow-soft hover:shadow-card hover:border-forest-200 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-2xl">{r.icon}</span>
                  <span className="text-[11px] font-bold text-ink-200 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className={`text-sm font-semibold text-ink-900 leading-snug mb-3 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {t(r)}
                </p>
                {lang === 'mr' && (
                  <p className="text-[11px] text-ink-400 mb-3 -mt-2">{r.en}</p>
                )}
                <div className="space-y-2 pt-3 border-t border-ink-50">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs text-ink-500 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                      {lang === 'mr' ? 'सर्वसाधारण' : 'Modal'}
                    </span>
                    <span className="text-lg font-bold text-forest-800">
                      ₹{r.modal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs text-ink-400 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                      {lang === 'mr' ? 'कमाल' : 'Max'}
                    </span>
                    <span className="text-xs font-semibold text-harvest-700">
                      ₹{r.max.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="text-[10px] text-ink-300 text-right">
                    {lang === 'mr' ? 'प्रति क्विंटल' : 'per quintal'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-center text-sm text-ink-400 py-12 border border-dashed border-ink-200 rounded-2xl"
          >
            {lang === 'mr' ? 'कोणताही शेतमाल आढळला नाही · No results found.' : 'No results found.'}
          </motion.p>
        )}

        <p className="mt-4 text-[11px] text-ink-400">
          {lang === 'mr'
            ? '* दर प्रत्येक लिलावानंतर अद्यतनित होतात. Prices update after each auction session.'
            : '* Prices update after each auction session.'}
        </p>
      </div>
    </section>
  );
}
