import { motion } from 'framer-motion'

export default function SectionHeading({ title, subtitle, centered = true }) {
  return (
    <motion.div
      className={`mb-12 ${centered ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="font-display font-bold text-4xl md:text-5xl text-cream tracking-tight gold-text">
        {title}
      </h2>
      <div className={centered ? 'section-divider' : 'section-divider-left'} />
      {subtitle && (
        <p className="text-cream/60 font-body text-lg mt-2">{subtitle}</p>
      )}
    </motion.div>
  )
}
