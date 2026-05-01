import { motion } from 'framer-motion';
import { Ticket, Download, Smartphone, ShieldCheck, Zap, Clock } from 'lucide-react';
import { downloads } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

const tokenYards = [
  {
    id: 'nandgaon',
    mr: 'नांदगाव लिलाव टोकन',
    en: 'Nandgaon Auction Tokens',
    note: { mr: 'मुख्य बाजारासाठी टोकन', en: 'For the main Nandgaon yard' },
    href: '#',
  },
  {
    id: 'bolthan',
    mr: 'बोलठाण लिलाव टोकन',
    en: 'Bolthan Auction Tokens',
    note: { mr: 'बोलठाण उपबाजारासाठी टोकन', en: 'For the Bolthan sub-yard' },
    href: '#',
  },
];

const tokenFeatures = [
  { icon: ShieldCheck, mr: 'सुरक्षित लॉगिन', en: 'Secure login required' },
  { icon: Clock, mr: '२४x७ टोकन उपलब्ध', en: '24×7 token generation' },
  { icon: Zap, mr: 'नांदगाव व बोलठाण', en: 'Nandgaon and Bolthan yards' },
  { icon: Smartphone, mr: 'मोबाईल अ‍ॅप उपलब्ध', en: 'Android app available' },
];

export default function Tokens() {
  const { lang, t } = useLang();

  return (
    <section id="tokens" className="py-10 lg:py-14">
      {/* Dark hero panel */}
      <div className="container-x px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 rounded-3xl overflow-hidden shadow-glow-green grain-overlay"
        >
          {/* Gold shimmer line at top */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-harvest-400/60 to-transparent" />

          <div className="relative p-6 sm:p-8 lg:p-10">
            {/* Section heading */}
            <div className="mb-6">
              <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-harvest-400/80 mb-3">
                {lang === 'mr' ? 'लिलाव टोकन व डाउनलोडस · Auction Tokens & Downloads' : 'Auction Tokens & Downloads'}
              </p>
              <h2 className={`text-3xl sm:text-4xl font-bold text-white ${
                lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
              }`}>
                {lang === 'mr' ? 'ऑनलाइन टोकन सेवा' : 'Online Token Service'}
              </h2>
              <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
              <p className="text-white/55 text-sm mt-3">
                Generate auction tokens online for Nandgaon and Bolthan yards
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Token yard cards */}
              {tokenYards.map((tok, i) => (
                <motion.a
                  key={tok.id}
                  href={tok.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group flex items-start gap-4 bg-white/8 backdrop-blur-sm border border-white/12 rounded-2xl p-5 hover:bg-white/14 hover:border-harvest-400/30 transition-all duration-300 shadow-[0_2px_16px_-4px_rgba(0,0,0,0.3)]"
                >
                  <span className="grid place-items-center h-12 w-12 rounded-xl bg-harvest-500/15 border border-harvest-400/25 text-harvest-300 shrink-0 group-hover:bg-harvest-500/25 transition-colors">
                    <Ticket className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <div className="flex-1">
                    <p className={`text-base font-semibold text-white ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                      {lang === 'mr' ? tok.mr : tok.en}
                    </p>
                    <p className={`text-xs text-white/55 mt-2 leading-relaxed ${lang === 'mr' ? 'font-marathi' : ''}`}>
                      {t(tok.note)}
                    </p>
                  </div>
                </motion.a>
              ))}

              {/* APK Download */}
              {downloads.map((d) => (
                <motion.a
                  key={d.file}
                  href={`/downloads/${d.file}`}
                  download
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.16 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group flex items-start gap-4 bg-harvest-500/10 border-2 border-harvest-400/25 hover:border-harvest-400/50 rounded-2xl p-5 hover:bg-harvest-500/15 transition-all duration-300"
                >
                  <span className="grid place-items-center h-12 w-12 rounded-xl bg-forest-950/50 border border-harvest-400/30 text-harvest-300 shrink-0">
                    <Smartphone className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <div className="flex-1">
                    <p className={`text-base font-semibold text-white ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                      {t(d.title)}
                    </p>
                    <p className={`text-xs text-white/55 mt-2 leading-relaxed ${lang === 'mr' ? 'font-marathi' : ''}`}>
                      {t(d.note)}
                    </p>
                    <p className="text-[10px] text-white/30 mt-2 truncate font-mono">{d.file}</p>
                  </div>
                  <Download className="h-4 w-4 text-harvest-400 shrink-0 mt-1 group-hover:translate-y-0.5 transition-transform" />
                </motion.a>
              ))}
            </div>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-8 pt-6 border-t border-white/8"
            >
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {tokenFeatures.map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/8 rounded-xl px-4 py-3">
                      <Icon className="h-4 w-4 text-harvest-400 shrink-0" />
                      <span className={`text-sm text-white/70 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                        {lang === 'mr' ? f.mr : f.en}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
