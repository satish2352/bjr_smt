import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { site, footerLinks, contact } from '../../data/content';
import { images } from '../../data/images';
import { useLang } from '../../context/LanguageContext';

export default function Footer() {
  const { lang, t } = useLang();

  return (
    <footer className="relative overflow-hidden">
      {/* Curved top SVG */}
      <div className="relative bg-canvas-50">
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block -mb-px"
          aria-hidden="true"
          preserveAspectRatio="none"
          style={{ height: 64 }}
        >
          <path d="M0 64 C360 0 1080 0 1440 64 L1440 64 L0 64 Z" fill="#0c3d27" />
        </svg>
      </div>

      <div className="bg-forest-900 text-white relative">
        {/* Grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />

        {/* Subtle glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-harvest-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Main footer content */}
        <div className="container-x px-5 sm:px-8 lg:px-12 pt-12 pb-10 relative">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand + contact */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="grid place-items-center h-11 w-11 bg-white rounded-xl overflow-hidden p-1 shrink-0 shadow-soft">
                  <img
                    src={images.source.logo}
                    alt="APMC Nandgaon logo"
                    className="h-full w-full object-contain"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </span>
                <div>
                  <p className={`text-sm font-semibold ${lang === 'mr' ? 'font-marathi leading-[1.4]' : 'leading-tight'}`}>
                    {lang === 'mr' ? site.nameMr : site.nameEn}
                  </p>
                  <p className="text-[11px] text-white/50 mt-0.5">{site.district}</p>
                </div>
              </div>

              {/* Contact info */}
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-3.5 w-3.5 text-harvest-400 shrink-0 mt-0.5" />
                  <p className={`text-xs text-white/65 leading-relaxed ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {lang === 'mr' ? contact.primaryAddressMr : contact.primaryAddressEn}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 text-harvest-400 shrink-0" />
                  <a href={`tel:${contact.phone}`} className="text-xs text-white/65 hover:text-white transition-colors">
                    {contact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 text-harvest-400 shrink-0" />
                  <a href={`mailto:${contact.emails[0]}`} className="text-xs text-white/65 hover:text-white transition-colors break-all">
                    {contact.emails[0]}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Org links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className={`text-sm font-semibold text-harvest-400 mb-4 ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                {lang === 'mr' ? 'संस्था' : 'Organization'}
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.org.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.to}
                      className={`text-xs text-white/65 hover:text-harvest-300 hover:underline transition-colors ${lang === 'mr' ? 'font-marathi' : ''}`}
                    >
                      {t(item)}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Schemes links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className={`text-sm font-semibold text-harvest-400 mb-4 ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                {lang === 'mr' ? 'योजना' : 'Schemes'}
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.schemes.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.to}
                      className={`text-xs text-white/65 hover:text-harvest-300 hover:underline transition-colors ${lang === 'mr' ? 'font-marathi' : ''}`}
                    >
                      {t(item)}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources + external links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className={`text-sm font-semibold text-harvest-400 mb-4 ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                {lang === 'mr' ? 'संसाधने' : 'Resources'}
              </h4>
              <ul className="space-y-2.5 mb-5">
                {footerLinks.resources.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.to}
                      className={`text-xs text-white/65 hover:text-harvest-300 hover:underline transition-colors ${lang === 'mr' ? 'font-marathi' : ''}`}
                    >
                      {t(item)}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* External gov links */}
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-wider text-white/30 font-medium mb-2">External Links</p>
                <a
                  href="https://www.maharashtra.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/50 hover:text-harvest-300 transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                  Govt. of Maharashtra
                </a>
                <a
                  href="https://www.msamb.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/50 hover:text-harvest-300 transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                  MSAMB
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-forest-800/60 bg-forest-950/50">
          <div className="container-x px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/40">
            <p>
              © {new Date().getFullYear()}{' '}
              <span className={lang === 'mr' ? 'font-marathi' : ''}>
                {lang === 'mr' ? site.copyright : site.nameEn}
              </span>
              {lang === 'mr' ? ' · सर्व हक्क राखीव.' : ' · All rights reserved.'}
            </p>
            <p className={lang === 'mr' ? 'font-marathi' : ''}>
              {t(site.tagline)}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
