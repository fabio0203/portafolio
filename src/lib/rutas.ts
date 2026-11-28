import { useEffect, useState } from 'react'

/** Enrutado mínimo por ruta (sin dependencias). Cloudflare Pages sirve index.html para cualquier ruta. */
const EVENTO = 'almanac:ruta'

export function navegar(ruta: string) {
  if (ruta === window.location.pathname + window.location.search + window.location.hash) return
  window.history.pushState({}, '', ruta)
  window.dispatchEvent(new Event(EVENTO))
  const hash = ruta.split('#')[1]
  if (hash) window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 400)
  else window.scrollTo({ top: 0 })
}

export function useRuta() {
  const [ruta, setRuta] = useState(() => window.location.pathname.replace(/\/+$/, '') || '/')
  useEffect(() => {
    const leer = () => setRuta(window.location.pathname.replace(/\/+$/, '') || '/')
    window.addEventListener('popstate', leer)
    window.addEventListener(EVENTO, leer)
    return () => {
      window.removeEventListener('popstate', leer)
      window.removeEventListener(EVENTO, leer)
    }
  }, [])
  return ruta
}

/** Para <a href> internos: navega sin recargar la página. */
export function alPulsarEnlace(e: React.MouseEvent<HTMLAnchorElement>, ruta: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  navegar(ruta)
}
