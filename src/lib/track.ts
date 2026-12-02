import { config } from '../data/content'

/** Medición propia: manda visitas, clics y solicitudes al Apps Script de Almanac. */
const VISITANTE_CLAVE = 'almanac_vid'

function visitante(): string {
  try {
    let v = localStorage.getItem(VISITANTE_CLAVE)
    if (!v) {
      v = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
      localStorage.setItem(VISITANTE_CLAVE, v)
    }
    return v
  } catch {
    return 'anon'
  }
}

function base() {
  const q = new URLSearchParams(window.location.search)
  return {
    visitante: visitante(),
    pagina: window.location.pathname + window.location.hash,
    origen: document.referrer ? new URL(document.referrer).hostname : 'directo',
    utmFuente: q.get('utm_source') || q.get('ref') || '',
    utmCampana: q.get('utm_campaign') || '',
    idioma: document.documentElement.lang || navigator.language,
    dispositivo: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Móvil' : 'Ordenador',
  }
}

function enviar(cuerpo: Record<string, unknown>): Promise<boolean> {
  if (!config.apiWeb) return Promise.resolve(false)
  // text/plain evita la comprobación previa de CORS; el script lee el cuerpo como JSON.
  return fetch(config.apiWeb, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(cuerpo),
    keepalive: true,
  })
    .then(() => true)
    .catch(() => false)
}

let visitaEnviada = false
export function registrarVisita() {
  if (visitaEnviada) return
  visitaEnviada = true
  void enviar({ accion: 'web_visita', datos: base() })
}

export function registrarEvento(evento: string, detalle = '') {
  void enviar({ accion: 'web_evento', datos: { ...base(), evento, detalle } })
}

/** Código corto que viaja en el mensaje de WhatsApp o en el asunto del correo para enlazarlo con su fila en Web Leads. */
export function refContacto(): string {
  const clave = 'almanac_ref'
  try {
    const r = sessionStorage.getItem(clave)
    if (r) return r
  } catch { /* sin almacenamiento */ }
  const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  let r = 'AL-'
  for (let i = 0; i < 4; i++) r += abc[Math.floor(Math.random() * abc.length)]
  try { sessionStorage.setItem(clave, r) } catch { /* sin almacenamiento */ }
  return r
}

/** Guarda en la base de datos que alguien abrió WhatsApp o el correo para hablar con Almanac. */
export function registrarContacto(canal: 'WhatsApp' | 'Correo', ref: string, desde = '') {
  void enviar({ accion: 'web_contacto', datos: { ...base(), canal, ref, desde } })
}

export function enviarSolicitud(datos: Record<string, string>) {
  return enviar({ accion: 'web_lead', datos: { ...base(), ...datos } })
}
