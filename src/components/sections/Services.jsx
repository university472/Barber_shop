import { useState } from 'react'
import { motion } from 'framer-motion'
import { services } from '../../data/services'
import ServiceCard from '../ui/ServiceCard'
import SectionHeading from '../ui/SectionHeading'

const tabs = ['all', 'cuts', 'beard', 'treatments']

export default function Services() {
  const [active, setActive] = useState('all')

  const filtered =
    active === 'all' ? services : services.filter((s) => s.category === active)

  const scrollToBooking = () => {
    const el = document.getElementById('booking')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="py-24 bg-barber-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="OUR SERVICES"
          subtitle="Transparent pricing. No surprises."
        />

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-2 text-sm font-body uppercase tracking-wider rounded-sm transition-all duration-200 capitalize ${
                active === tab
                  ? 'bg-gold-500 text-barber-dark font-bold'
                  : 'gold-border text-gold-500 hover:bg-gold-500/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filtered.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBook={scrollToBooking}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
