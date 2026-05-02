import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials } from '../../data/testimonials'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials() {
  const [start, setStart] = useState(0)
  const [paused, setPaused] = useState(false)
  const perPage = 3

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setStart((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [paused])

  const visible = Array.from(
    { length: perPage },
    (_, i) => testimonials[(start + i) % testimonials.length]
  )

  return (
    <section id="testimonials" className="py-24 bg-barber-card relative">
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
          <SectionHeading title="WHAT OUR CLIENTS SAY" />
          <span className="bg-gold-500 text-barber-dark text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap -mt-8 md:mt-0">
            4.9 ★ · 150+ Google Reviews
          </span>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Desktop: 3 cards */}
          <div className="hidden md:grid grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {visible.map((t) => (
                <motion.div
                  key={t.id + '-' + start}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-barber-surface border border-barber-border rounded-xl p-6 flex flex-col gap-4"
                >
                  <TestimonialContent t={t} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mobile: 1 card */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonials[start].id + '-mobile'}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="bg-barber-surface border border-barber-border rounded-xl p-6"
              >
                <TestimonialContent t={testimonials[start]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setStart(i)}
              className={`rounded-full transition-all duration-300 ${
                i === start ? 'bg-gold-500 w-6 h-2' : 'bg-barber-muted w-2 h-2'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialContent({ t }) {
  return (
    <>
      <div className="text-5xl font-display gold-text opacity-40 leading-none select-none">
        "
      </div>
      <p className="text-cream/80 font-body text-sm italic leading-relaxed flex-1">
        {t.text}
      </p>
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={i < t.rating ? 'text-gold-400' : 'text-barber-muted'}
          >
            ★
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 pt-3 border-t border-barber-border">
        <div className="w-9 h-9 rounded-full bg-gold-500 flex items-center justify-center text-barber-dark font-bold text-sm flex-shrink-0">
          {t.name.charAt(0)}
        </div>
        <div>
          <p className="font-body text-sm text-cream font-semibold">{t.name}</p>
          <p className="text-cream/40 text-xs font-body">
            via Google · Barber: {t.barber}
          </p>
        </div>
      </div>
    </>
  )
}
