import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Vehicles from '@/components/Vehicles'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import WhatsAppButton from '@/components/WhatsAppButton'
import GoToTopBTN from '@/components/GoToTopBTN'
// import Temp from '@/components/Temp'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Vehicles />
      <Testimonials />
      <Contact />
      <WhatsAppButton />
      <GoToTopBTN />
      {/* <Temp /> */}
    </main>
  )
}