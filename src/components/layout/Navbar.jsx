import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = ['Home', 'Services', 'Gallery', 'Team', 'Contact']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-barber-dark/98 shadow-lg shadow-black/30'
          : 'bg-barber-dark/95'
      } backdrop-blur-md border-b border-barber-border`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex flex-col leading-none cursor-pointer"
            onClick={() => scrollTo('home')}
          >
            <span className="font-display font-bold text-2xl gold-text">
              FADEZ
            </span>
            <span className="text-xs tracking-[0.3em] text-gold-500 font-body uppercase">
              Barbershop
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="font-body text-sm tracking-widest uppercase text-cream/70 hover:text-gold-400 transition-colors duration-200"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Book Now + Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollTo('booking')}
              className="hidden md:block bg-gold-500 hover:bg-gold-400 text-barber-dark font-semibold px-6 py-2 text-sm tracking-wider uppercase transition-all duration-200 rounded-sm"
            >
              Book Now
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-cream/70 hover:text-gold-400 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-barber-surface border-t border-barber-border overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="font-body text-sm tracking-widest uppercase text-cream/70 hover:text-gold-400 transition-colors text-left py-2"
                >
                  {link}
                </button>
              ))}
              <button
                onClick={() => scrollTo('booking')}
                className="bg-gold-500 hover:bg-gold-400 text-barber-dark font-bold py-3 text-sm tracking-wider uppercase rounded-sm mt-2 transition-all"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
