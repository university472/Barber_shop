import { motion } from 'framer-motion'

export default function BarberCard({ barber, onBook }) {
  return (
    <motion.div
      className="bg-barber-card border border-barber-border rounded-xl overflow-hidden card-hover flex flex-col"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(201,168,76,0.15)' }}
    >
      <div className="relative overflow-hidden group aspect-square">
        <img
          src={barber.photo}
          alt={barber.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-barber-dark/80 via-transparent to-transparent group-hover:from-gold-600/30 transition-all duration-300" />
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-xl text-cream">{barber.name}</h3>
          <p className="text-gold-500 text-xs tracking-widest uppercase font-body mt-0.5">
            {barber.title}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="gold-border text-gold-500 text-xs px-2 py-1 rounded-full">
            {barber.specialty}
          </span>
          <span className="gold-border text-gold-500 text-xs px-2 py-1 rounded-full">
            {barber.experience}
          </span>
        </div>
        <p className="text-cream/60 text-sm font-body leading-relaxed flex-1">
          {barber.bio}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-barber-border">
          <div className="flex items-center gap-1 text-cream/50 text-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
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
            <span className="text-xs">{barber.instagram}</span>
          </div>
          <button
            onClick={() => onBook && onBook(barber)}
            className="gold-border text-gold-500 hover:bg-gold-500 hover:text-barber-dark text-xs font-semibold px-3 py-1.5 rounded-md transition-all duration-200"
          >
            Book with {barber.name.split(' ')[0]}
          </button>
        </div>
      </div>
    </motion.div>
  )
}
