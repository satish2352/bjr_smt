import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { images } from '../../data/images';
import { useLang } from '../../context/LanguageContext';

export default function PageHero({ pageKey, eyebrow, eyebrowEn, title, titleEn, breadcrumb, breadcrumbEn }) {
  const { lang, t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const imgUrl = images.pageHero[pageKey] || images.source.marketOffice;

  const resolvedEyebrow = eyebrow && typeof eyebrow === 'object'
    ? t(eyebrow)
    : (lang === 'en' && eyebrowEn ? eyebrowEn : eyebrow);
  const resolvedTitle = title && typeof title === 'object'
    ? t(title)
    : (lang === 'en' && titleEn ? titleEn : title);
  const crumbs = lang === 'en' && breadcrumbEn ? breadcrumbEn : breadcrumb;

  return (
    <div ref={ref} className="relative overflow-hidden grain-overlay" style={{ height: '260px' }}>
      {/* Parallax background image */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-[130%] -top-[15%]"
      >
        <img
          src={imgUrl}
          alt={`${resolvedTitle} banner`}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          decoding="async"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallback) {
              e.currentTarget.dataset.fallback = '1';
              e.currentTarget.src = 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&q=80&auto=format&fit=crop';
            }
          }}
        />
      </motion.div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-900/70 to-forest-800/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />

      {/* Shimmer accent line at top */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-harvest-400/60 to-transparent" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative h-full flex flex-col justify-end container-x px-5 sm:px-8 lg:px-12 pb-8 pt-24"
      >
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          aria-label="Breadcrumb"
          className="mb-3"
        >
          <ol className="flex items-center gap-1.5 text-xs text-white/60">
            <li>
              <Link to="/" className="inline-flex items-center gap-1 hover:text-harvest-300 transition-colors">
                <Home className="h-3 w-3" />
                <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? 'होम' : 'Home'}</span>
              </Link>
            </li>
            {crumbs && crumbs.length > 0 && crumbs.map((crumb, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 text-white/30" />
                {crumb.to ? (
                  <Link to={crumb.to} className={`hover:text-harvest-300 transition-colors ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={`text-white/80 ${lang === 'mr' ? 'font-marathi' : ''}`}>{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="text-[11px] uppercase tracking-[0.25em] text-harvest-400 mb-2 font-medium"
        >
          {resolvedEyebrow}
        </motion.p>

        {/* Page title */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={`text-2xl sm:text-3xl lg:text-4xl text-white font-bold ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}
        >
          {resolvedTitle}
        </motion.h1>
      </motion.div>
    </div>
  );
}
