import { motion } from 'framer-motion'
import { team } from '../../data/team'
import BarberCard from '../ui/BarberCard'
import SectionHeading from '../ui/SectionHeading'

export default function Team() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="team" className="py-24 bg-barber-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="MEET THE TEAM"
          subtitle="The hands behind the craft"
        />
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {team.map((barber) => (
            <BarberCard
              key={barber.id}
              barber={barber}
              onBook={scrollToBooking}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
