import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import Journey from '../components/Journey'
import Achievements from '../components/Achievements'
import Testimonials from '../components/Testimonials'
import Faq from '../components/Faq'
import Blog from '../components/Blog'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Journey />
        <Achievements />
        <Testimonials />
        <Faq />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}
