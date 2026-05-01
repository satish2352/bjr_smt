import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, UserX } from 'lucide-react';
import { staff } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

export default function Staff() {
  const { lang, t } = useLang();
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return staff
      .map((s, i) => ({ ...s, sn: i + 1 }))
      .filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.post.mr.includes(q) ||
          s.post.en.toLowerCase().includes(q),
      );
  }, [query]);

  const totalCount = staff.length;
  const vacantCount = staff.filter((s) => s.vacant).length;

  return (
    <section id="staff" className="py-10 lg:py-14 bg-gradient-to-b from-canvas-50 to-white">
      <div className="container-x px-5 sm:px-8 lg:px-12">
        {/* Section heading + search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-6"
        >
          <div>
            <p className="section-eyebrow mb-2">
              {lang === 'mr' ? 'कर्मचारी वृंद · Staff Directory' : 'Staff Directory'}
            </p>
            <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
              lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
            }`}>
              {lang === 'mr' ? 'समितीचा कार्यरत संघ' : 'Committee Staff Team'}
            </h2>
            <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
            <p className="text-sm text-ink-500 mt-2">
              {totalCount} staff · <span className="text-harvest-700">{vacantCount} vacant positions</span>
            </p>
          </div>
          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'mr' ? 'नाव/पद शोधा…' : 'Search name/post…'}
              className="w-full bg-white border border-ink-200 rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-500/15 transition shadow-sm"
              aria-label="Search staff"
            />
          </div>
        </motion.div>

        {/* Staff card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {list.map((s, i) => (
            <motion.div
              key={s.sn}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.04 }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className={`flex items-start gap-3 rounded-2xl border p-4 transition-all duration-300 ${
                s.vacant
                  ? 'border-dashed border-harvest-300 bg-harvest-50/50 hover:bg-harvest-50'
                  : 'bg-white border-ink-100 shadow-soft hover:shadow-card hover:border-forest-200'
              }`}
            >
              {/* Avatar */}
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-marathi font-bold text-sm shrink-0 ${
                s.vacant
                  ? 'bg-harvest-100 text-harvest-700 border border-harvest-200'
                  : 'bg-gradient-to-br from-forest-100 to-forest-200 text-forest-800'
              }`}>
                {s.vacant
                  ? <UserX className="h-5 w-5" />
                  : getInitials(s.name)
                }
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2">
                  <p className={`font-marathi text-sm leading-snug flex-1 ${
                    s.vacant ? 'text-harvest-700 italic' : 'text-ink-900 font-semibold'
                  }`}>
                    {s.name}
                  </p>
                  {s.vacant && (
                    <span className={`shrink-0 text-[9px] bg-harvest-200 text-harvest-800 px-1.5 py-0.5 rounded-full uppercase font-bold ${lang === 'mr' ? 'font-marathi' : ''}`}>
                      {lang === 'mr' ? 'रिक्त' : 'Vacant'}
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-1 leading-snug ${
                  s.vacant ? 'text-harvest-600' : 'text-forest-700'
                } ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {t(s.post)}
                </p>
                {lang === 'mr' && (
                  <p className="text-[10px] text-ink-400 mt-0.5">{s.post.en}</p>
                )}
                <p className="text-[10px] text-ink-300 tabular-nums mt-1">#{s.sn}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {list.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-center text-sm text-ink-400 py-12 border border-dashed border-ink-200 rounded-2xl"
          >
            {lang === 'mr' ? 'कोणताही कर्मचारी आढळला नाही · No staff found.' : 'No staff found.'}
          </motion.p>
        )}

        {list.length !== totalCount && (
          <p className="mt-3 text-xs text-ink-400 text-right">
            Showing {list.length} of {totalCount}
          </p>
        )}
      </div>
    </section>
  );
}

function getInitials(name) {
  const cleaned = name.replace(/^(श्री\.|सौ\.)\s*/, '').trim();
  const parts = cleaned.split(/\s+/);
  const first = parts[0]?.[0] || '?';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return first + last;
}
