import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { gallery } from '../../data/gallery'
import SectionHeading from '../ui/SectionHeading'

const categories = ['all', 'fade', 'beard', 'cut', 'shop']

export default function Gallery() {
  const [active, setActive] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const filtered =
    active === 'all' ? gallery : gallery.filter((g) => g.category === active)

  const openLightbox = (item) => setLightbox(item)
  const closeLightbox = () => setLightbox(null)

  const navigate = (dir) => {
    const idx = filtered.findIndex((g) => g.id === lightbox.id)
    const next = (idx + dir + filtered.length) % filtered.length
    setLightbox(filtered[next])
  }

  return (
    <section id="gallery" className="py-24 bg-barber-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="OUR WORK"
          subtitle="Every cut. Every client. Every time."
        />

        {/* Filter pills */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 text-xs font-body uppercase tracking-wider rounded-full transition-all capitalize ${
                active === cat
                  ? 'bg-gold-500 text-barber-dark font-bold'
                  : 'gold-border text-gold-500 hover:bg-gold-500/10'
              }`}
            >
              {cat === 'all'
                ? 'All'
                : cat === 'fade'
                  ? 'Fades'
                  : cat === 'beard'
                    ? 'Beard'
                    : cat === 'cut'
                      ? 'Cuts'
                      : 'Shop'}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid rounded-md overflow-hidden relative group cursor-pointer"
              onClick={() => openLightbox(item)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
                <ZoomIn
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  size={28}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          className="flex items-center justify-center gap-3 mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gold-500"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle
              cx="17.5"
              cy="6.5"
              r="1"
              fill="currentColor"
              stroke="none"
            />
          </svg>
          <span className="font-body text-cream/70">
            Follow us{' '}
            <a
              href="#"
              className="text-gold-400 hover:text-gold-300 transition-colors font-semibold"
            >
              @fadez.barbershop
            </a>
          </span>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src.replace('w=600', 'w=1200')}
                alt={lightbox.alt}
                className="max-h-[80vh] rounded-lg object-contain"
              />
              <button
                onClick={closeLightbox}
                className="absolute top-3 right-3 text-white hover:text-gold-400 transition-colors bg-black/50 rounded-full p-1"
              >
                <X size={22} />
              </button>
              <button
                onClick={() => navigate(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white hover:text-gold-400 transition-colors bg-black/50 rounded-full p-2"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={() => navigate(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white hover:text-gold-400 transition-colors bg-black/50 rounded-full p-2"
              >
                <ChevronRight size={22} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
