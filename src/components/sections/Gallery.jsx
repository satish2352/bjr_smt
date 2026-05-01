import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Images, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { gallery } from '../../data/content';
import { images } from '../../data/images';
import { useLang } from '../../context/LanguageContext';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&q=80&auto=format&fit=crop';

export default function Gallery() {
  const { lang, t } = useLang();
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length));
  }, []);
  const goNext = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % gallery.length));
  }, []);

  // Keyboard shortcuts + body scroll lock while modal is open
  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, close, goPrev, goNext]);

  const active = activeIndex !== null ? gallery[activeIndex] : null;
  const activeImg =
    activeIndex !== null ? images.gallery[activeIndex % images.gallery.length] : null;

  return (
    <section id="gallery" className="py-10 lg:py-14">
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
            {lang === 'mr' ? 'गॅलरी · Gallery' : 'Gallery'}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.5] pb-1' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? 'बाजार समितीच्या आठवणी' : 'Glimpses of APMC Nandgaon'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          <p className="text-sm text-ink-500 mt-2">
            Glimpses of auctions, sub-yards and farmer gatherings at APMC Nandgaon
          </p>
        </motion.div>

        {/* Bento-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[180px] grid-flow-dense">
          {gallery.map((g, i) => {
            const imgUrl = images.gallery[i % images.gallery.length];
            const isTall = i === 0 || i === 4 || i === 8;

            return (
              <motion.button
                type="button"
                key={i}
                onClick={() => setActiveIndex(i)}
                aria-label={`Open ${g.caption.en}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                className={`relative overflow-hidden rounded-2xl group cursor-zoom-in shadow-soft hover:shadow-card focus:outline-none focus:ring-2 focus:ring-harvest-500 focus:ring-offset-2 ${
                  isTall ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${g.caption.en} · ${g.caption.mr}`}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = '1';
                      e.currentTarget.src = FALLBACK_IMG;
                    }
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {g.count > 1 && (
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 bg-black/40 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full border border-white/20">
                      <Images className="h-2.5 w-2.5" />
                      {g.count}
                    </span>
                  </div>
                )}

                <figcaption className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transition-transform text-left">
                  <p className={`text-xs text-white leading-snug font-medium ${lang === 'mr' ? 'font-marathi' : ''}`}>
                    {t(g.caption)}
                  </p>
                </figcaption>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── Lightbox modal ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={active.caption.en}
          >
            {/* Close button */}
            <button
              onClick={(e) => { e.stopPropagation(); close(); }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 grid place-items-center h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Counter */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 text-xs text-white/70 bg-white/10 backdrop-blur border border-white/15 rounded-full px-3 py-1.5">
              {activeIndex + 1} / {gallery.length}
            </div>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 grid place-items-center h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 grid place-items-center h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            {/* Image + caption — stop click propagation so clicking image doesn't close */}
            <motion.figure
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[88vh] flex flex-col items-center gap-4"
            >
              <img
                src={activeImg}
                alt={`${active.caption.en} · ${active.caption.mr}`}
                className="max-w-full max-h-[78vh] object-contain rounded-xl shadow-2xl"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallback) {
                    e.currentTarget.dataset.fallback = '1';
                    e.currentTarget.src = FALLBACK_IMG;
                  }
                }}
              />
              <figcaption className="text-center max-w-2xl px-4">
                <p className={`text-base sm:text-lg text-white font-semibold ${lang === 'mr' ? 'font-marathi' : ''}`}>
                  {t(active.caption)}
                </p>
                {lang === 'mr' && (
                  <p className="text-xs text-white/60 mt-1">{active.caption.en}</p>
                )}
                {active.count > 1 && (
                  <p className="text-[11px] text-harvest-300 mt-2 inline-flex items-center gap-1">
                    <Images className="h-3 w-3" />
                    {active.count} {lang === 'mr' ? 'फोटो उपलब्ध' : 'photos in this set'}
                  </p>
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
