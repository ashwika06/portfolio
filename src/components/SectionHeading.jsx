import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}
    >
      <p className="font-mono text-xs tracking-[0.35em] uppercase text-gold/80 mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl font-medium text-mist">{title}</h2>
    </motion.div>
  )
}
