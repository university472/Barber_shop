import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="bg-barber-dark">
      {/* Info Strip */}
      <motion.div
        className="bg-barber-surface border-t border-b border-barber-border py-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl">📍</span>
              <h4 className="font-display text-lg text-cream">Address</h4>
              <p className="text-cream/60 font-body text-sm">
                Shop #12, Gulberg Colony
                <br />
                Faisalabad, Punjab 38000
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl">📞</span>
              <h4 className="font-display text-lg text-cream">Phone</h4>
              <a
                href="tel:+923001234567"
                className="text-cream/60 hover:text-gold-400 transition-colors font-body text-sm"
              >
                +92 300 1234567
              </a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl">🕐</span>
              <h4 className="font-display text-lg text-cream">Hours</h4>
              <p className="text-cream/60 font-body text-sm">
                Mon–Sat: 9am – 9pm
                <br />
                Sun: 10am – 8pm
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Google Maps Embed */}
      <div className="w-full h-80 md:h-96">
        <iframe
          title="Fadez Barbershop Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108852.0627661862!2d73.0350!3d31.4504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922693f0!2sFaisalabad%2C+Punjab%2C+Pakistan!5e0!3m2!1sen!2spk!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
