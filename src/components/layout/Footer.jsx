export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-barber-surface border-t border-barber-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex flex-col leading-none mb-4">
              <span className="font-display font-bold text-3xl gold-text">
                FADEZ
              </span>
              <span className="text-xs tracking-[0.3em] text-gold-500 font-body uppercase">
                Barbershop
              </span>
            </div>
            <p className="text-cream/50 text-sm font-body leading-relaxed">
              Premium grooming for the modern Pakistani gentleman. Serving
              Faisalabad since 2014.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="w-8 h-8 rounded-full gold-border flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-barber-dark transition-all"
                aria-label="Instagram"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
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
              </a>
              <a
                href="https://wa.me/923001234567"
                className="w-8 h-8 rounded-full gold-border flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-barber-dark transition-all"
                aria-label="WhatsApp"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-cream text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                'Home',
                'Services',
                'Gallery',
                'Team',
                'Booking',
                'Contact'
              ].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-cream/50 hover:text-gold-400 text-sm font-body transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-cream text-lg mb-4">
              Our Services
            </h4>
            <ul className="space-y-2">
              {[
                'Classic Haircut',
                'Skin Fade',
                'Beard Trim & Shape',
                'Hot Towel Shave',
                'Hair + Beard Combo'
              ].map((s) => (
                <li key={s}>
                  <span className="text-cream/50 text-sm font-body">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Us */}
          <div>
            <h4 className="font-display text-cream text-lg mb-4">Visit Us</h4>
            <div className="space-y-3 text-sm font-body">
              <p className="text-cream/50">
                📍 Shop #12, Gulberg Colony
                <br />
                Faisalabad, Punjab 38000
              </p>
              <p>
                <a
                  href="tel:+923001234567"
                  className="text-gold-400 hover:text-gold-300 transition-colors"
                >
                  📞 +92 300 1234567
                </a>
              </p>
              <div className="text-cream/50">
                <p className="text-cream/70 font-semibold mb-1">HOURS</p>
                <p>Mon–Sat: 9am – 9pm</p>
                <p>Sun: 10am – 8pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-barber-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 text-xs font-body">
            © 2024 Fadez Barbershop, Faisalabad. All rights reserved.
          </p>
          <p className="text-cream/30 text-xs font-body">
            Designed with ♥ for Faisalabad
          </p>
        </div>
      </div>
    </footer>
  )
}
