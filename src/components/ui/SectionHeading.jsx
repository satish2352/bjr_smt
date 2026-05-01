import { motion } from 'framer-motion';
import { useLang } from '../../context/LanguageContext';

/**
 * SectionHeading — animated eyebrow + display heading with motion underline.
 * Props: eyebrow, title, subtitle (all may be {mr,en} objects or plain strings)
 *        align: 'left' | 'center'
 *        invert: boolean (white text variant)
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', invert = false }) {
  const { lang, t } = useLang();
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  const eyebrowText = eyebrow ? t(eyebrow) : null;
  const titleText = t(title);
  const subtitleText = subtitle ? t(subtitle) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl flex flex-col gap-2 ${alignCls}`}
    >
      {eyebrowText && (
        <motion.p
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className={`text-xs uppercase tracking-[0.22em] font-semibold ${
            invert ? 'text-harvest-300' : 'text-harvest-600'
          }`}
        >
          <span className={lang === 'mr' ? 'font-marathi' : ''}>{eyebrowText}</span>
        </motion.p>
      )}

      <div className="relative inline-block">
        <h2 className={`text-3xl sm:text-4xl font-bold ${
          lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
        } ${invert ? 'text-white' : 'text-forest-900'}`}>
          {titleText}
        </h2>
        {/* Animated underline scribble */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: align === 'center' ? 'center' : 'left' }}
          className="h-[3px] mt-1 rounded-full bg-gradient-to-r from-harvest-400 via-harvest-300 to-transparent"
        />
      </div>

      {subtitleText && (
        <p className={`text-base leading-relaxed mt-1 ${
          lang === 'mr' ? 'font-marathi' : ''
        } ${invert ? 'text-white/70' : 'text-ink-500'}`}>
          {subtitleText}
        </p>
      )}
    </motion.div>
  );
}
