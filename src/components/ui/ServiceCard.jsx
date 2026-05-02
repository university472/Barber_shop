import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

export default function ServiceCard({ service, onBook }) {
  return (
    <motion.div
      className="bg-barber-card border border-barber-border rounded-lg p-6 card-hover flex flex-col gap-3"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(201,168,76,0.15)' }}
    >
      <div className="flex items-center justify-between">
        <span className="text-3xl">{service.icon}</span>
        {service.popular && (
          <span className="bg-gold-500 text-barber-dark text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            Popular
          </span>
        )}
      </div>
      <div>
        <h3 className="font-display text-xl text-cream">{service.name}</h3>
        <p className="text-gold-500 text-sm font-body mt-0.5">{service.urdu}</p>
      </div>
      <div className="flex items-center gap-1 text-cream/50 text-sm">
        <Clock size={14} />
        <span>{service.duration}</span>
      </div>
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-barber-border">
        <span className="font-display text-2xl gold-text font-bold">
          Rs. {service.price}
        </span>
        <button
          onClick={() => onBook && onBook(service)}
          className="gold-border text-gold-500 hover:bg-gold-500 hover:text-barber-dark text-sm font-semibold px-4 py-2 rounded-md transition-all duration-200"
        >
          Book This
        </button>
      </div>
    </motion.div>
  )
}
