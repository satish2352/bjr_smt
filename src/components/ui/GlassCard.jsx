import { motion } from 'framer-motion';

/**
 * GlassCard — Framer Motion whileInView glass card primitive.
 * Props:
 *   dark     — dark variant (forest-950 bg)
 *   hover    — enable hover lift
 *   delay    — animation stagger delay in seconds
 *   once     — only animate once on enter
 *   className — extra Tailwind classes
 */
export default function GlassCard({
  children,
  className = '',
  dark = false,
  hover = true,
  delay = 0,
  once = true,
  ...rest
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`rounded-2xl border p-5 transition-shadow duration-300 ${
        dark
          ? 'bg-forest-950/80 backdrop-blur-md border-forest-800/60 text-white shadow-glow-green'
          : 'bg-white/70 backdrop-blur-sm border-white/60 shadow-glass hover:shadow-card'
      } ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
