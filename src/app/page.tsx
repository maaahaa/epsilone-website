import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import FormationsSection from '@/components/sections/FormationsSection'
import VisionSection from '@/components/sections/VisionSection'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FormationsSection />
        <VisionSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
