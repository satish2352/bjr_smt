import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { board } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

// Gradient combos for the featured trio
const trioGradients = [
  'from-forest-900 via-forest-800 to-forest-950', // Chair — darkest
  'from-forest-700 to-forest-900',                  // Vice-chair
  'from-ink-800 to-ink-900',                         // Secretary
];

export default function Board() {
  const { lang, t } = useLang();
  const chair = board[0];
  const vice = board[1];
  const secretary = board.find((p) => p.role.en === 'Member Secretary');
  const directors = board.filter((p, i) => i !== 0 && i !== 1 && p.role.en !== 'Member Secretary');

  const trio = [chair, vice, secretary].filter(Boolean);

  return (
    <section id="board" className="py-10 lg:py-14 bg-gradient-to-b from-white to-canvas-50">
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
            {lang === 'mr' ? 'विद्यमान संचालक मंडळ · Current Board' : 'Current Board'}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? '१९ सदस्यांचे संचालक मंडळ' : 'Board of 19 Members'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          <p className="text-sm text-ink-500 mt-2">
            Chairman, Vice-Chairman, Member Secretary and 16 Directors
          </p>
        </motion.div>

        {/* Featured trio — large gradient hero cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-6">
          {trio.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${trioGradients[i]} text-white p-6 shadow-glow-green grain-overlay`}
            >
              {/* Gold shimmer line at top */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-harvest-400/60 to-transparent" />

              {/* Initials avatar */}
              <div className={`h-16 w-16 rounded-2xl flex items-center justify-center font-marathi font-bold text-xl mb-4 ${
                i === 0 ? 'bg-harvest-500 text-forest-950 shadow-glow-gold' : 'bg-white/10 text-white border border-white/20'
              }`}>
                {getInitials(p.name)}
              </div>

              {/* Role badge */}
              <div className={`inline-block text-[11px] px-3 py-1 rounded-full mb-3 font-medium ${
                i === 0 ? 'bg-harvest-400/20 text-harvest-300 border border-harvest-400/30' : 'bg-white/10 text-white/70 border border-white/20'
              }`}>
                <span className={lang === 'mr' ? 'font-marathi' : ''}>{t(p.role)}</span>
              </div>

              {/* Name */}
              <p className={`text-base font-bold leading-snug ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                {p.name}
              </p>

              {/* Village */}
              <p className="flex items-center gap-1.5 text-xs text-white/55 mt-2">
                <MapPin className="h-3 w-3" />
                <span className="font-marathi">{p.village}</span>
              </p>
            </motion.div>
          ))}
        </div>

        {/* Directors grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <h3 className={`text-base font-bold text-forest-900 ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
              {lang === 'mr' ? 'संचालक' : 'Directors'}
              <span className="text-sm text-ink-400 font-normal ml-2">({directors.length})</span>
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-forest-200 to-transparent" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {directors.map((p, i) => (
              <motion.div
                key={p.name + i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.35, delay: (i % 4) * 0.05 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="flex items-center gap-3 bg-white rounded-xl border border-ink-100 p-3 shadow-soft hover:shadow-card hover:border-forest-200 transition-all duration-300"
              >
                {/* Avatar */}
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-forest-100 to-forest-200 flex items-center justify-center font-marathi font-bold text-sm text-forest-800 shrink-0">
                  {getInitials(p.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-marathi text-sm font-semibold text-ink-900 leading-snug truncate">{p.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-ink-400 shrink-0" />
                    <p className="font-marathi text-[11px] text-ink-500 truncate">{p.village}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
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
