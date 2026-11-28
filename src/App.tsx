import { useEffect } from 'react'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useLenis } from './hooks/useLenis'
import { ContactModalProvider } from './context/ContactModalContext'
import { ContactModal } from './components/ui/ContactModal'
import { CustomCursor } from './components/ui/CustomCursor'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { CaseStudies } from './components/sections/CaseStudies'
import { Projects } from './components/sections/Projects'
import { Services } from './components/sections/Services'
import { Contact } from './components/sections/Contact'
import { Packages } from './components/sections/Packages'
import { Audit } from './components/sections/Audit'
import { LangProvider } from './i18n/LangContext'
import { registrarVisita } from './lib/track'

export default function App() {
  const reduced = useReducedMotion()
  useLenis(reduced)
  useEffect(() => registrarVisita(), [])
  // Enlaces con #seccion (p. ej. #audit desde la bio de Instagram): baja a la sección al cargar
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 900)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <LangProvider>
    <ContactModalProvider>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <CaseStudies />
        <Projects />
        <Services />
        <Packages />
        <Audit />
        <Contact />
      </main>
      <Footer />
      <ContactModal />
    </ContactModalProvider>
    </LangProvider>
  )
}
