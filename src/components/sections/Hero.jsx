import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

const container = {
  hidden: {},
  visible: { transition: { delayChildren: 0.2, staggerChildren: 0.12 } }
}
const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
}

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-barber-dark via-barber-surface to-barber-dark overflow-hidden pt-16"
    >
      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}
      />

      {/* Decorative scissors SVG */}
      <motion.div
        className="absolute top-10 right-[-5%] md:right-10 opacity-[0.08] pointer-events-none select-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <svg
          width="420"
          height="420"
          viewBox="0 0 100 100"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="1.5"
        >
          <circle cx="25" cy="25" r="10" />
          <circle cx="75" cy="25" r="10" />
          <line x1="32" y1="32" x2="68" y2="68" />
          <line x1="68" y1="32" x2="32" y2="68" />
        </svg>
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={item}
          className="text-xs tracking-[0.5em] uppercase text-gold-500 font-body mb-6"
        >
          Faisalabad's Finest
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display font-black leading-none mb-6"
        >
          <span className="block text-6xl md:text-8xl lg:text-9xl text-cream">
            PRECISION.
          </span>
          <span className="block text-6xl md:text-8xl lg:text-9xl text-cream">
            TRADITION.
          </span>
          <span className="block text-6xl md:text-8xl lg:text-9xl gold-text">
            STYLE.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-cream/60 text-lg font-body max-w-md mb-10 leading-relaxed"
        >
          Where every cut tells a story. Premium grooming for the modern
          Pakistani gentleman.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center gap-4 mb-14"
        >
          <button
            onClick={() => scrollTo('booking')}
            className="flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-barber-dark font-bold px-8 py-4 text-sm tracking-widest uppercase transition-all duration-200 rounded-sm"
          >
            Book Appointment <ArrowRight size={16} />
          </button>
          <button
            onClick={() => scrollTo('services')}
            className="flex items-center gap-2 gold-border text-gold-500 hover:bg-gold-500 hover:text-barber-dark font-bold px-8 py-4 text-sm tracking-widest uppercase transition-all duration-200 rounded-sm"
          >
            View Services
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={item}
          className="flex items-center gap-6 text-center"
        >
          {[
            ['500+', 'Happy Clients'],
            ['10+', 'Years Experience'],
            ['4.9★', 'Rating']
          ].map(([val, label], i) => (
            <div key={i} className="flex items-center gap-6">
              {i > 0 && <div className="w-px h-10 bg-gold-500/30" />}
              <div>
                <p className="font-display text-2xl gold-text font-bold">
                  {val}
                </p>
                <p className="text-cream/50 text-xs font-body uppercase tracking-widest">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={24} className="text-gold-500 opacity-60" />
      </motion.div>
    </section>
  )
}
