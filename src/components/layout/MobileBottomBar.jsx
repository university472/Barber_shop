import { Phone, Scissors, MapPin } from 'lucide-react'

export default function MobileBottomBar() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-barber-dark/95 backdrop-blur-md border-t border-barber-border h-16">
      <div className="flex h-full">
        <a
          href="tel:+923001234567"
          className="flex-1 flex flex-col items-center justify-center gap-1 text-cream/70 hover:text-gold-400 transition-colors"
        >
          <Phone size={18} />
          <span className="text-xs font-body">Call</span>
        </a>
        <button
          onClick={scrollToBooking}
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-gold-500 text-barber-dark font-bold"
        >
          <Scissors size={18} />
          <span className="text-xs font-body">Book Now</span>
        </button>
        <a
          href="https://maps.google.com/?q=Gulberg+Colony+Faisalabad+Pakistan"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 text-cream/70 hover:text-gold-400 transition-colors"
        >
          <MapPin size={18} />
          <span className="text-xs font-body">Directions</span>
        </a>
      </div>
    </div>
  )
}
