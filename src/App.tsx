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
import { Diagnostico } from './components/sections/Diagnostico'
import { ChatFlotante } from './components/ui/ChatFlotante'
import { LangProvider } from './i18n/LangContext'
import { registrarVisita } from './lib/track'
import { useRuta } from './lib/rutas'
import { Productos, Gracias } from './paginas/Tienda'
import { Privacidad } from './paginas/Privacidad'
import { Clientes } from './paginas/Clientes'
import { NuestrosProductos } from './components/sections/NuestrosProductos'
import { ORDEN, LANDING } from './data/productos'
import type { ProductoId } from './data/precios'

// /auditoria y /auditoria/<red>: enlaces cortos para los perfiles. Se abre solo el formulario
// y se anota la red como utm_source. /auditoria a secas se queda limpia, sin etiquetas.
const atajo = window.location.pathname.match(/^\/auditoria(?:\/(instagram|whatsapp|facebook))?\/?$/)
if (atajo?.[1] && !window.location.search) {
  window.history.replaceState(null, '', `${window.location.pathname}?utm_source=${atajo[1]}&utm_campaign=auditoria`)
}

export default function App() {
  const ruta = useRuta()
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
      <main key={ruta}>{pagina(ruta)}</main>
      <Footer />
      <ContactModal />
      <ChatFlotante />
    </ContactModalProvider>
    </LangProvider>
  )
}

/** Las antiguas páginas /productos/<id> ya no existen: cada producto tiene su landing. */
function ALaLanding({ id }: { id: ProductoId }) {
  useEffect(() => { window.location.replace(LANDING[id]) }, [id])
  return <div style={{ minHeight: '70vh' }} />
}

function pagina(ruta: string) {
  if (ruta === '/productos') return <Productos />
  const m = ruta.match(/^\/productos\/([a-z0-9-]+)$/)
  if (m && (ORDEN as string[]).includes(m[1])) return <ALaLanding id={m[1] as ProductoId} />
  if (ruta === '/gracias') return <Gracias />
  if (ruta === '/privacidad') return <Privacidad />
  if (ruta === '/clientes') return <Clientes />
  if (/^\/auditoria(\/[a-z]+)?$/.test(ruta)) return <div className="pt-6 md:pt-8"><Diagnostico directo /></div>
  return (
    <>
      <Hero />
      <About />
      <CaseStudies />
      <Projects />
      <NuestrosProductos />
      <Services />
      <Packages />
      <Diagnostico />
      <Contact />
    </>
  )
}
