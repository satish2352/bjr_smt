import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Officials from '../components/sections/Officials';
import Facilities from '../components/sections/Facilities';
import MarketRates from '../components/sections/MarketRates';
import Notices from '../components/sections/Notices';
import SubMarkets from '../components/sections/SubMarkets';
import Schemes from '../components/sections/Schemes';
import Gallery from '../components/sections/Gallery';
import { useLang } from '../context/LanguageContext';

export default function Home() {
  const { lang } = useLang();

  return (
    <>
      <Hero />

      {/* PRIMARY SERVICE — market rates immediately after hero */}
      <MarketRates limit={8} featured />

      {/* Esteemed officials — placed right after the rates */}
      <Officials />

      {/* About the committee */}
      <About />

      {/* Sub-markets */}
      <SubMarkets compact />

      {/* Brief Facilities preview */}
      <Facilities limit={5} />

      {/* Schemes preview */}
      <Schemes />

      {/* Notices */}
      <Notices />

      {/* Gallery preview */}
      <Gallery />

      {/* CTA Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative py-10 lg:py-14 overflow-hidden grain-overlay"
      >
        {/* Dark green gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950" />

        {/* Gold glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-harvest-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-forest-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top accent line */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-harvest-400/50 to-transparent" />

        <div className="relative container-x px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 bg-harvest-500/15 border border-harvest-400/25 text-harvest-300 text-[11px] font-medium rounded-full px-4 py-1.5 mb-5">
                <Sparkles className="h-3 w-3" />
                <span className={lang === 'mr' ? 'font-marathi' : ''}>
                  {lang === 'mr' ? 'कृषी उत्पन्न बाजार समिती, नांदगाव' : 'Agricultural Produce Market Committee, Nandgaon'}
                </span>
              </div>

              <h2 className={`text-3xl sm:text-4xl text-white font-bold ${
                lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
              }`}>
                {lang === 'mr' ? 'शेतकऱ्यांसाठी सर्व सेवा एकाच ठिकाणी' : 'All Services for Farmers in One Place'}
              </h2>
              <p className={`mt-4 text-white/65 text-base max-w-lg leading-relaxed ${lang === 'mr' ? 'font-marathi' : ''}`}>
                {lang === 'mr'
                  ? 'आमचा इतिहास जाणून घ्या, शासकीय योजना शोधा, आजचे बाजार दर पहा आणि लिलाव टोकन तयार करा — सर्व काही APMC नांदगाव मधून.'
                  : 'Learn about our history, discover government schemes, access live market rates, and generate auction tokens — all from APMC Nandgaon.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/about"
                className="btn-gold group"
              >
                <span className={lang === 'mr' ? 'font-marathi' : ''}>
                  {lang === 'mr' ? 'संस्थेबद्दल जाणून घ्या' : 'Learn About Us'}
                </span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/rates"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm hover:bg-white/18 text-white px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <span className={lang === 'mr' ? 'font-marathi' : ''}>
                  {lang === 'mr' ? 'आजचे बाजार दर' : "Today's Market Rates"}
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
