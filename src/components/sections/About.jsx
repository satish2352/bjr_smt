import { motion } from 'framer-motion';
import { about } from '../../data/content';
import { images } from '../../data/images';
import { useLang } from '../../context/LanguageContext';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function About() {
  const { lang, t } = useLang();
  const bodyParagraphs = lang === 'mr' ? about.body : (about.bodyEn || about.body);

  return (
    <section id="about" className="py-10 lg:py-14 overflow-hidden">
      <div className="container-x px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <motion.div {...fadeUp(0)} className="mb-6">
          <p className="section-eyebrow mb-2">
            <span className={lang === 'mr' ? 'font-marathi' : ''}>{t(about.eyebrow)}</span>
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {t(about.heading)}
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ transformOrigin: 'left' }}
            className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-harvest-200/30"
          />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Body text */}
          <div className="lg:col-span-7 space-y-5">
            {bodyParagraphs.map((p, i) => (
              <motion.p
                key={i}
                {...fadeUp(0.1 + i * 0.08)}
                className={`text-base leading-relaxed text-ink-700 ${
                  lang === 'mr' ? 'font-marathi' : ''
                } ${i === 0 ? 'text-lg text-ink-800' : ''} ${
                  /* Pull-quote accent on first paragraph in Marathi mode
                     (English mode uses the drop-cap instead) */
                  i === 0 && lang === 'mr'
                    ? 'border-l-4 border-harvest-400 pl-4 sm:pl-5'
                    : ''
                }`}
              >
                {/* Drop cap on first paragraph — English only.
                    Devanagari is a complex script (consonant + matra clusters);
                    splitting `p[0]`/`p.slice(1)` orphans the matra and shows
                    a dotted-circle placeholder. Drop-caps are also a Latin
                    typography convention, not a Marathi one. */}
                {i === 0 && lang === 'en' ? (
                  <>
                    <span className="float-left text-5xl font-bold leading-none mr-2 mt-1 text-forest-800 font-display">
                      {p[0]}
                    </span>
                    {p.slice(1)}
                  </>
                ) : p}
              </motion.p>
            ))}

            {/* Key dates — gradient highlight cards */}
            <motion.div {...fadeUp(0.4)} className="mt-8 grid sm:grid-cols-3 gap-4">
              {about.highlights.map((h, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`rounded-2xl p-5 border transition-shadow duration-300 ${
                    i === 0
                      ? 'bg-forest-900 border-forest-800 text-white shadow-glow-green'
                      : i === 1
                      ? 'bg-gradient-to-br from-harvest-500/10 to-harvest-200/5 border-harvest-200 text-ink-900'
                      : 'bg-gradient-to-br from-forest-50 to-canvas-100 border-forest-100 text-ink-900'
                  }`}
                >
                  <p className={`font-mono text-xl font-bold mb-2 ${
                    i === 0 ? 'text-harvest-300' : 'text-forest-800'
                  }`}>
                    {h.value}
                  </p>
                  <p className={`text-sm font-semibold leading-snug ${
                    lang === 'mr' ? 'font-marathi' : 'font-display'
                  } ${i === 0 ? 'text-white' : 'text-ink-900'}`}>
                    {t(h.title)}
                  </p>
                  <p className={`text-xs mt-1 leading-relaxed ${
                    lang === 'mr' ? 'font-marathi' : ''
                  } ${i === 0 ? 'text-white/60' : 'text-ink-500'}`}>
                    {t(h.note)}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Photo + stats */}
          <motion.div
            {...fadeUp(0.2)}
            className="lg:col-span-5 space-y-5"
          >
            {/* Photo card */}
            <div className="relative rounded-2xl overflow-hidden shadow-card group">
              <img
                src={images.about}
                alt="APMC Nandgaon market activity · नांदगाव बाजार"
                className="w-full h-72 object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallback) {
                    e.currentTarget.dataset.fallback = '1';
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1400&q=80&auto=format&fit=crop';
                  }
                }}
              />
              {/* Caption overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/80 to-transparent p-4">
                <p className={`text-white text-xs font-medium ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {lang === 'mr' ? 'नांदगाव बाजार समिती — बाजाराची दृश्ये' : 'APMC Nandgaon — Market activity'}
                </p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: '1948', labelMr: 'स्थापना', labelEn: 'Founded' },
                { value: '67', labelMr: 'गावे', labelEn: 'Villages' },
                { value: '3', labelMr: 'बाजार यार्ड', labelEn: 'Yards' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  className="glass-card p-4 text-center"
                >
                  <p className="font-bold text-2xl text-forest-800 font-display">{s.value}</p>
                  <p className={`text-xs text-ink-500 mt-1 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {lang === 'mr' ? s.labelMr : s.labelEn}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
