import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import MobileBottomBar from './components/layout/MobileBottomBar'
import WhatsAppFloat from './components/ui/WhatsAppFloat'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Gallery from './components/sections/Gallery'
import Team from './components/sections/Team'
import Testimonials from './components/sections/Testimonials'
import Booking from './components/sections/Booking'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <div className="bg-barber-dark min-h-screen font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Team />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppFloat />
    </div>
  )
}
