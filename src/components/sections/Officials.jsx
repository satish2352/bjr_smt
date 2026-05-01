import { motion } from 'framer-motion';
import { Crown, Briefcase, Shield, Sparkles } from 'lucide-react';
import { officials } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

// Tier configuration — accent colors, icons, headings
const tierConfig = {
  committee: {
    icon: Shield,
    accent: 'forest',
    ringFrom: 'from-forest-500',
    ringTo: 'to-forest-800',
    badge: 'bg-forest-50 text-forest-800 border-forest-200',
    gradient: 'from-forest-900 via-forest-800 to-forest-950',
    headingMr: 'समिती पदाधिकारी',
    headingEn: 'Committee Officials',
    subtitleMr: 'विद्यमान कार्यकारी नेतृत्व',
    subtitleEn: 'Current operational leadership',
  },
  state: {
    icon: Crown,
    accent: 'harvest',
    ringFrom: 'from-harvest-300',
    ringTo: 'to-harvest-600',
    badge: 'bg-harvest-50 text-harvest-800 border-harvest-200',
    gradient: 'from-harvest-600 via-harvest-700 to-forest-900',
    headingMr: 'राज्य शासन',
    headingEn: 'State Government',
    subtitleMr: 'महाराष्ट्र शासन — पदाधिकारी',
    subtitleEn: 'Government of Maharashtra leadership',
  },
  admin: {
    icon: Briefcase,
    accent: 'forest',
    ringFrom: 'from-forest-400',
    ringTo: 'to-forest-700',
    badge: 'bg-forest-50 text-forest-700 border-forest-200',
    gradient: 'from-forest-700 via-forest-800 to-forest-900',
    headingMr: 'पणन विभाग',
    headingEn: 'Marketing Department',
    subtitleMr: 'राज्य कृषी पणन प्रशासन',
    subtitleEn: 'State Agricultural Marketing administration',
  },
};

function getInitials(name) {
  const cleaned = name
    .replace(/^(मा\.ना\.श्रीमती|मा\.ना\.श्री\.|मा\.ना\.\s*श्री\.|मा\.\s*ना\.\s*श्री\.|मा\.श्री\.|मा\.\s*श्री\.)\s*/u, '')
    .replace(/^(श्री\.|सौ\.)\s*/, '')
    .trim();
  const parts = cleaned.split(/\s+/);
  const first = parts[0]?.[0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return first + last;
}

// Photo frame with gradient ring + initials fallback
function Portrait({ person, size = 'md', tier }) {
  const cfg = tierConfig[tier];
  const dimensions = {
    sm: 'h-16 w-16 sm:h-20 sm:w-20',
    md: 'h-24 w-24 sm:h-28 sm:w-28',
    lg: 'h-32 w-32 sm:h-40 sm:w-40',
  }[size];

  return (
    <div className={`relative ${dimensions} shrink-0`}>
      {/* Gradient ring */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${cfg.ringFrom} ${cfg.ringTo} p-[3px] shadow-glow-green`}>
        <div className="relative h-full w-full rounded-full overflow-hidden bg-canvas-100">
          {person.photo ? (
            <img
              src={person.photo}
              alt={`${person.nameEn} · ${person.name}`}
              className="absolute inset-0 w-full h-full object-cover object-top"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                if (!e.currentTarget.dataset.fallback) {
                  e.currentTarget.dataset.fallback = '1';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    e.currentTarget.remove();
                    const span = document.createElement('div');
                    span.className =
                      'absolute inset-0 flex items-center justify-center bg-gradient-to-br from-forest-700 to-forest-900 text-white font-marathi font-bold text-xl';
                    span.textContent = getInitials(person.name);
                    parent.appendChild(span);
                  }
                }
              }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-forest-700 to-forest-900 text-white font-marathi font-bold text-xl">
              {getInitials(person.name)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Premium leadership card — used for Committee tier (Chairman + Vice-Chairman)
function FeaturedCard({ person, lang, t, delay = 0 }) {
  const cfg = tierConfig[person.tier];
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="group relative overflow-hidden rounded-3xl bg-white border border-ink-100 shadow-soft hover:shadow-card transition-all duration-300"
    >
      {/* Decorative gradient strip */}
      <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${cfg.ringFrom} ${cfg.ringTo}`} />

      <div className="p-6 sm:p-7">
        <div className="flex items-start gap-5 sm:gap-6">
          <Portrait person={person} size="lg" tier={person.tier} />
          <div className="flex-1 min-w-0 pt-1">
            <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] ${cfg.badge} border rounded-full px-2.5 py-1 mb-3`}>
              <Sparkles className="h-3 w-3" />
              <span className={lang === 'mr' ? 'font-marathi' : ''}>
                {lang === 'mr' ? person.role.mr : person.role.en}
              </span>
            </span>

            {lang === 'mr' ? (
              <>
                <p className="font-marathi text-lg sm:text-xl font-bold text-ink-900 leading-[1.4] break-words">
                  {person.name}
                </p>
                <p className="text-xs text-ink-400 mt-1">{person.nameEn}</p>
              </>
            ) : (
              <>
                <p className="text-lg sm:text-xl font-bold text-ink-900 leading-snug font-display">
                  {person.nameEn}
                </p>
                <p className="font-marathi text-xs text-ink-400 mt-1">{person.name}</p>
              </>
            )}

            <div className="mt-3 pt-3 border-t border-ink-100">
              {lang === 'mr' ? (
                <p className="font-marathi text-sm text-forest-800 leading-snug">
                  {person.role.mr}
                </p>
              ) : (
                <p className="text-sm text-forest-800 leading-snug">
                  {person.role.en}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hover gradient veil */}
      <div className={`absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r ${cfg.ringFrom} ${cfg.ringTo} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
    </motion.div>
  );
}

// Compact card — used for State and Admin tiers
function CompactCard({ person, lang, delay = 0 }) {
  const cfg = tierConfig[person.tier];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-2xl bg-white border border-ink-100 shadow-soft hover:shadow-card hover:border-forest-200 transition-all duration-300 text-center p-5"
    >
      <div className="flex justify-center mb-4">
        <Portrait person={person} size="md" tier={person.tier} />
      </div>

      {lang === 'mr' ? (
        <>
          <p className="font-marathi text-sm font-bold text-ink-900 leading-[1.4] break-words">
            {person.name}
          </p>
          <p className="text-[11px] text-ink-400 mt-1">{person.nameEn}</p>
        </>
      ) : (
        <>
          <p className="text-sm font-bold text-ink-900 leading-snug">
            {person.nameEn}
          </p>
          <p className="font-marathi text-[11px] text-ink-400 mt-1">{person.name}</p>
        </>
      )}

      <div className="mt-3 pt-3 border-t border-ink-100">
        <p className={`text-xs text-forest-700 leading-snug ${lang === 'mr' ? 'font-marathi' : ''}`}>
          {lang === 'mr' ? person.role.mr : person.role.en}
        </p>
      </div>

      {/* Hover gradient bottom-line */}
      <div className={`absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r ${cfg.ringFrom} ${cfg.ringTo} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
    </motion.div>
  );
}

// Premium tier-divider with icon, gradient bar, heading, count
function TierDivider({ tier, count, lang }) {
  const cfg = tierConfig[tier];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45 }}
      className="flex items-center gap-4 mb-5"
    >
      <span className={`grid place-items-center h-10 w-10 rounded-xl bg-gradient-to-br ${cfg.gradient} text-white shadow-soft shrink-0`}>
        <Icon className="h-4 w-4" strokeWidth={2.4} />
      </span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold text-forest-900 ${lang === 'mr' ? 'font-marathi leading-[1.4]' : ''}`}>
          {lang === 'mr' ? cfg.headingMr : cfg.headingEn}
        </p>
        <p className={`text-[11px] text-ink-500 mt-0.5 ${lang === 'mr' ? 'font-marathi' : ''}`}>
          {lang === 'mr' ? cfg.subtitleMr : cfg.subtitleEn}
        </p>
      </div>
      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-ink-400 bg-canvas-100 px-2.5 py-1 rounded-full border border-ink-100">
        {count} {count === 1 ? 'leader' : 'leaders'}
      </span>
      <div className="hidden md:block flex-1 max-w-[120px] h-px bg-gradient-to-r from-ink-200 to-transparent" />
    </motion.div>
  );
}

export default function Officials() {
  const { lang, t } = useLang();
  const state = officials.filter((o) => o.tier === 'state');
  const admin = officials.filter((o) => o.tier === 'admin');
  const committee = officials.filter((o) => o.tier === 'committee');

  return (
    <section
      id="officials"
      className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-canvas-50 via-white to-canvas-50"
    >
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-0">
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-harvest-200/25 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 bg-forest-200/40 rounded-full blur-3xl" />
      </div>

      <div className="container-x px-5 sm:px-8 lg:px-12 relative">
        {/* ── Section heading ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-6"
        >
          <p className="section-eyebrow mb-2">
            {lang === 'mr' ? 'सन्माननिय पदाधिकारी · Esteemed Officials' : 'Esteemed Officials'}
          </p>
          <h2 className={`text-2xl sm:text-3xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? 'मार्गदर्शक नेतृत्व' : 'Guiding Leadership'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          <p className={`text-sm text-ink-500 mt-2 ${lang === 'mr' ? 'font-marathi' : ''}`}>
            {lang === 'mr'
              ? 'राज्य शासन ते समिती — APMC नांदगावचे मार्गदर्शक'
              : 'From the State Government to the Committee — leadership of APMC Nandgaon'}
          </p>
        </motion.div>

        {/* ── 1) State Government ─────────────────────────────────────── */}
        {state.length > 0 && (
          <div className="mb-8">
            <TierDivider tier="state" count={state.length} lang={lang} />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {state.map((p, i) => (
                <CompactCard key={p.nameEn + i} person={p} lang={lang} delay={i * 0.06} />
              ))}
            </div>
          </div>
        )}

        {/* ── 2) Marketing Department ────────────────────────────────── */}
        {admin.length > 0 && (
          <div className="mb-8">
            <TierDivider tier="admin" count={admin.length} lang={lang} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {admin.map((p, i) => (
                <CompactCard key={p.nameEn + i} person={p} lang={lang} delay={i * 0.06} />
              ))}
            </div>
          </div>
        )}

        {/* ── 3) Committee (chairman + vice-chairman, featured) ───────── */}
        {committee.length > 0 && (
          <div>
            <TierDivider tier="committee" count={committee.length} lang={lang} />
            <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
              {committee.map((p, i) => (
                <FeaturedCard key={p.nameEn + i} person={p} lang={lang} t={t} delay={i * 0.08} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
