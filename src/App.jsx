import { BrowserRouter } from 'react-router-dom'
import { useRevealAll } from './hooks/useRevealAll'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import KeffiyehDivider from './components/KeffiyehDivider'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import WhyAdvertising from './sections/WhyAdvertising'
import FunFacts from './sections/FunFacts'
import Contact from './sections/Contact'

function AppInner() {
  useRevealAll()

  return (
    <div id="app">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <KeffiyehDivider />
      <About />
      <Projects />
      <Skills />
      <WhyAdvertising />
      <FunFacts />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
