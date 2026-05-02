import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { team } from '../../data/team'
import { services } from '../../data/services'

const initialForm = {
  name: '',
  phone: '+92 300 0000000',
  barber: '',
  service: '',
  date: '',
  time: '',
  notes: ''
}

export default function Booking() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('')

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async () => {
    setStatus('loading')
    try {
      const res = await fetch('http://localhost:3001/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setMessage(`Booking confirmed! Your ID: ${data.id}`)
        setForm(initialForm)
      } else {
        setStatus('error')
        setMessage(data.message || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Please call us directly.')
    }
  }

  const inputClass =
    'w-full bg-barber-surface border border-barber-border rounded-md px-4 py-3 text-cream font-body text-sm placeholder:text-cream/30 focus:outline-none focus:border-gold-500 transition-colors'
  const labelClass =
    'block text-cream/60 text-xs font-body uppercase tracking-widest mb-1.5'

  return (
    <section id="booking" className="py-24 bg-barber-surface">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="BOOK YOUR APPOINTMENT"
          subtitle="Ready in under 60 seconds"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-barber-card border border-barber-border rounded-xl p-8 space-y-6"
        >
          {/* Name */}
          <div>
            <label className={labelClass}>Full Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={handle}
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          {/* Phone */}
          <div>
            <label className={labelClass}>Phone Number *</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handle}
              placeholder="+92 300 0000000"
              className={inputClass}
            />
          </div>

          {/* Barber */}
          <div>
            <label className={labelClass}>Select Barber *</label>
            <select
              name="barber"
              value={form.barber}
              onChange={handle}
              className={inputClass + ' cursor-pointer'}
            >
              <option value="">Choose your barber</option>
              {team.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name} — {b.specialty}
                </option>
              ))}
            </select>
          </div>

          {/* Service */}
          <div>
            <label className={labelClass}>Select Service *</label>
            <select
              name="service"
              value={form.service}
              onChange={handle}
              className={inputClass + ' cursor-pointer'}
            >
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} — Rs. {s.price} ({s.duration})
                </option>
              ))}
            </select>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Date *</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handle}
                className={inputClass}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <label className={labelClass}>Preferred Time *</label>
              <select
                name="time"
                value={form.time}
                onChange={handle}
                className={inputClass + ' cursor-pointer'}
              >
                <option value="">Select time</option>
                {[
                  '9:00 AM',
                  '10:00 AM',
                  '11:00 AM',
                  '12:00 PM',
                  '1:00 PM',
                  '2:00 PM',
                  '3:00 PM',
                  '4:00 PM',
                  '5:00 PM',
                  '6:00 PM',
                  '7:00 PM',
                  '8:00 PM'
                ].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className={labelClass}>
              Special request or message (optional)
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handle}
              placeholder="Any special requests..."
              rows={3}
              className={inputClass + ' resize-none'}
            />
          </div>

          {/* Status message */}
          {status === 'success' && (
            <div className="bg-green-900/30 border border-green-700/50 rounded-md px-4 py-3 text-green-400 text-sm font-body">
              ✅ {message}
            </div>
          )}
          {status === 'error' && (
            <div className="bg-red-900/30 border border-red-700/50 rounded-md px-4 py-3 text-red-400 text-sm font-body">
              ❌ {message}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={submit}
            disabled={status === 'loading'}
            className="w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-50 text-barber-dark font-bold py-4 text-sm tracking-widest uppercase rounded-md transition-all duration-200"
          >
            {status === 'loading' ? 'Booking...' : 'Confirm Booking'}
          </button>

          {/* Shop Hours */}
          <div className="pt-4 border-t border-barber-border">
            <h4 className="text-cream/50 text-xs uppercase tracking-widest font-body mb-3">
              Shop Hours
            </h4>
            <div className="space-y-1.5">
              {[
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday'
              ].map((day) => (
                <div
                  key={day}
                  className="flex justify-between text-sm font-body"
                >
                  <span className="text-cream/60">{day}</span>
                  <span className="text-cream/80">9:00 AM – 9:00 PM</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-body">
                <span className="text-cream/60">Sunday</span>
                <span className="text-cream/80">10:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>

          {/* Walk-ins */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-cream/60 text-xs font-body uppercase tracking-widest">
              Walk-ins Welcome
            </span>
          </div>

          {/* Address & CTA links */}
          <div className="flex flex-col gap-1 text-xs font-body text-cream/50 text-center">
            <span>📍 Shop #12, Gulberg Colony, Faisalabad, Punjab 38000</span>
            <a
              href="tel:+923001234567"
              className="text-gold-400 hover:text-gold-300 transition-colors"
            >
              📞 +92 300 1234567
            </a>
            <a
              href="https://wa.me/923001234567?text=Hi%20Fadez%20Barbershop!%20I'd%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:opacity-80 transition-opacity"
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
