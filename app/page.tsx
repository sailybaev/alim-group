import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import CompanyInfo from '@/sections/CompanyInfo'
import Features from '@/sections/Features'
import Services from '@/sections/Services'
import Partners from '@/sections/Partners'
import Contact from '@/sections/Contact'

export default function Home() {
  return (
    <main className="bg-coal overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <CompanyInfo />
      <Features />
      <Services />
      <Partners />
      <Contact />
      <Footer />
    </main>
  )
}
