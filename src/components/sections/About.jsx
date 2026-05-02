import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-r from-barber-surface via-barber-card to-barber-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <SectionHeading title="OUR STORY" centered={false} />
            <p className="text-cream/70 font-body text-lg leading-relaxed mt-6">
              Fadez Barbershop has served the men of Faisalabad since 2014.
              Founded on the belief that every man deserves a sharp cut and a
              relaxing experience, we combine old-school barbering craft with
              modern precision. From classic fades to hot towel shaves — we do
              it all.
            </p>
            <div className="flex gap-8 mt-10">
              {[
                ['2014', 'Founded'],
                ['4', 'Master Barbers'],
                ['500+', 'Monthly Clients']
              ].map(([val, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl gold-text font-bold">
                    {val}
                  </p>
                  <p className="text-cream/50 text-xs uppercase tracking-widest font-body mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative bg-barber-card border border-barber-border rounded-xl p-10"
          >
            <span className="font-display text-9xl gold-text opacity-20 leading-none absolute -top-4 left-6 select-none">
              "
            </span>
            <p className="font-display text-xl md:text-2xl text-cream italic leading-relaxed relative z-10 mt-4">
              A haircut is not just a service — it's confidence, crafted.
            </p>
            <p className="text-gold-500 text-sm font-body mt-6 tracking-widest uppercase">
              — Usman, Head Barber
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
