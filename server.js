import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

/* ✅ Fix __dirname in ES modules */
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3001

/* ✅ Middleware */
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

/* =======================
   📦 DATA
======================= */

const services = [
  {
    id: 1,
    name: 'Classic Haircut',
    urdu: 'کلاسک بال',
    price: 500,
    duration: '30 min',
    icon: '✂️'
  },
  {
    id: 2,
    name: 'Skin Fade',
    urdu: 'اسکن فیڈ',
    price: 700,
    duration: '45 min',
    icon: '⚡'
  },
  {
    id: 3,
    name: 'Beard Trim & Shape',
    urdu: 'داڑھی',
    price: 400,
    duration: '20 min',
    icon: '🪒'
  },
  {
    id: 4,
    name: 'Hot Towel Shave',
    urdu: 'گرم تولیہ شیو',
    price: 600,
    duration: '40 min',
    icon: '🔥'
  },
  {
    id: 5,
    name: 'Hair + Beard Combo',
    urdu: 'کمبو پیکیج',
    price: 1000,
    duration: '60 min',
    icon: '👑'
  },
  {
    id: 6,
    name: 'Kids Haircut',
    urdu: 'بچوں کے بال',
    price: 350,
    duration: '25 min',
    icon: '⭐'
  },
  {
    id: 7,
    name: 'Head Massage',
    urdu: 'سر کی مالش',
    price: 300,
    duration: '15 min',
    icon: '💆'
  },
  {
    id: 8,
    name: 'Color & Highlights',
    urdu: 'بال کلر',
    price: 1500,
    duration: '90 min',
    icon: '🎨'
  }
]

const team = [
  {
    id: 1,
    name: 'Usman Malik',
    title: 'Head Barber',
    specialty: 'Skin Fades',
    experience: '10 Years'
  },
  {
    id: 2,
    name: 'Ali Raza',
    title: 'Senior Barber',
    specialty: 'Beard Styling',
    experience: '7 Years'
  },
  {
    id: 3,
    name: 'Hassan Tariq',
    title: 'Style Specialist',
    specialty: 'Hair Color',
    experience: '4 Years'
  },
  {
    id: 4,
    name: 'Bilal Ahmed',
    title: 'Junior Barber',
    specialty: 'Kids Cuts',
    experience: '2 Years'
  }
]

/* =======================
   📡 ROUTES
======================= */

app.get('/api/services', (req, res) => {
  res.json(services)
})

app.get('/api/team', (req, res) => {
  res.json(team)
})

/* =======================
   📅 BOOKING API
======================= */

app.post('/api/booking', (req, res) => {
  const { name, phone, barber, service, date, time } = req.body

  if (!name || !phone || !barber || !service || !date || !time) {
    return res.status(400).json({
      success: false,
      message: 'Please fill all fields'
    })
  }

  /* ✅ Phone validation */
  const phoneRegex = /^(\+92|0)[0-9]{10}$/
  if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
    return res.status(400).json({
      success: false,
      message: 'Invalid phone number'
    })
  }

  const bookingId =
    'FADEZ-' + Math.random().toString(36).substring(2, 8).toUpperCase()

  const booking = {
    id: bookingId,
    ...req.body,
    createdAt: new Date().toISOString()
  }

  console.log('📅 New Booking:', booking)

  try {
    const filePath = path.join(__dirname, 'bookings.json')

    let existing = []
    if (fs.existsSync(filePath)) {
      existing = JSON.parse(fs.readFileSync(filePath))
    }

    existing.push(booking)

    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2))
  } catch (err) {
    console.error('❌ Error saving booking:', err.message)
  }

  res.json({
    success: true,
    message: 'Booking successful!',
    id: bookingId
  })
})

/* =======================
   🚀 SERVE FRONTEND (PRODUCTION)
======================= */

app.use(express.static(path.join(__dirname, 'dist')))

app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'))
  }
})

/* =======================
   ▶ START SERVER
======================= */

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
