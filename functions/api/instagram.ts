// /api/instagram → webhook de Instagram: el "ManyChat" propio de Almanac.
//
// Flujo:
//  1. Alguien comenta la palabra clave de un reel (p. ej. SISTEMA).
//  2. Respondemos en privado (private reply) con un botón "Enviar enlace" y, si el flujo lo dice,
//     contestamos en público al comentario ("¡Te lo mandé por mensaje!").
//  3. Al tocar el botón (o si escribe la palabra por mensaje), miramos si nos sigue:
//       - sí  → le mandamos el botón con el enlace (con utm del flujo).
//       - no  → le pedimos que nos siga y que vuelva a tocar el botón.
//  4. Todo queda registrado en la hoja "IG Leads" a través del Apps Script del panel.
//
// Los flujos (palabra, mensajes, enlace) se leen de la hoja "IG Flujos" vía el Apps Script,
// que también guarda y renueva el token de Instagram.
//
// Variables de Cloudflare: IG_VERIFY_TOKEN, IG_APP_SECRET, APPS_SCRIPT_URL, APPS_SCRIPT_CLAVE.

const GRAPH = 'https://graph.instagram.com/v21.0'

interface Env {
  IG_VERIFY_TOKEN?: string
  IG_APP_SECRET?: string
  APPS_SCRIPT_URL?: string
  APPS_SCRIPT_CLAVE?: string
}

export interface Flujo {
  id: string
  reel: string
  palabra: string
  apertura: string
  boton: string
  enlace: string
  noSigue: string
  respuestaPublica: string
}

interface Ctx {
  request: Request
  env: Env
  waitUntil: (p: Promise<unknown>) => void
}

// ── Utilidades ────────────────────────────────────────────────────────
export const normalizar = (t: string) =>
  String(t || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export const contienePalabra = (texto: string, palabra: string) => {
  const p = normalizar(palabra)
  return !!p && ` ${normalizar(texto)} `.includes(` ${p} `)
}

const codigoReel = (url: string) => (String(url).match(/\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/) || [])[1] || ''

async function hmacHex(secreto: string, cuerpo: string) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const firma = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(cuerpo))
  return [...new Uint8Array(firma)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function panel(env: Env, accion: string, datos: Record<string, unknown> = {}) {
  if (!env.APPS_SCRIPT_URL || !env.APPS_SCRIPT_CLAVE) throw new Error('Falta APPS_SCRIPT_URL o APPS_SCRIPT_CLAVE')
  const r = await fetch(env.APPS_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ accion, clave: env.APPS_SCRIPT_CLAVE, datos }),
    redirect: 'follow',
  })
  const j = (await r.json().catch(() => ({}))) as { ok?: boolean; resultado?: unknown; error?: string }
  if (!j.ok) throw new Error(`Panel ${accion}: ${j.error || r.status}`)
  return j.resultado as Record<string, unknown>
}

let cache: { hasta: number; flujos: Flujo[]; token: string; cuenta: string } | null = null
async function configuracion(env: Env) {
  if (cache && cache.hasta > Date.now()) return cache
  const d = (await panel(env, 'ig_flujos')) as { flujos: Flujo[]; token: string; cuenta?: string }
  cache = { hasta: Date.now() + 60_000, flujos: d.flujos || [], token: d.token || '', cuenta: String(d.cuenta || '') }
  return cache
}

async function graph(token: string, ruta: string, cuerpo?: unknown) {
  const r = await fetch(`${GRAPH}/${ruta}${ruta.includes('?') ? '&' : '?'}access_token=${encodeURIComponent(token)}`, {
    method: cuerpo ? 'POST' : 'GET',
    headers: cuerpo ? { 'Content-Type': 'application/json' } : {},
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  })
  const j = (await r.json().catch(() => ({}))) as Record<string, unknown>
  if (!r.ok) throw new Error(`Graph ${ruta.split('?')[0]} ${r.status}: ${JSON.stringify(j).slice(0, 200)}`)
  return j
}

const permalinks = new Map<string, string>()
async function reelCoincide(token: string, flujo: Flujo, mediaId: string) {
  if (!flujo.reel) return true // sin reel = vale para cualquier publicación
  if (flujo.reel === mediaId) return true
  let link = permalinks.get(mediaId)
  if (!link) {
    const m = await graph(token, `${mediaId}?fields=permalink`).catch(() => ({}) as Record<string, unknown>)
    link = String(m.permalink || '')
    permalinks.set(mediaId, link)
  }
  return !!link && codigoReel(link) === codigoReel(flujo.reel)
}

export const conUtm = (enlace: string, flujo: string, usuario: string) => {
  try {
    const u = new URL(enlace)
    u.searchParams.set('utm_source', 'instagram')
    u.searchParams.set('utm_medium', 'dm')
    u.searchParams.set('utm_campaign', flujo)
    if (usuario) u.searchParams.set('utm_content', usuario)
    return u.toString()
  } catch {
    return enlace
  }
}

const botonPostback = (texto: string, titulo: string, flujoId: string) => ({
  attachment: {
    type: 'template',
    payload: { template_type: 'button', text: texto.slice(0, 640), buttons: [{ type: 'postback', title: titulo.slice(0, 20), payload: `FLUJO:${flujoId}` }] },
  },
})

const botonEnlace = (texto: string, titulo: string, url: string) => ({
  attachment: {
    type: 'template',
    payload: { template_type: 'button', text: texto.slice(0, 640), buttons: [{ type: 'web_url', title: titulo.slice(0, 20), url }] },
  },
})

// ── Paso 1: comentario con palabra clave ─────────────────────────────
async function alComentario(env: Env, v: Record<string, any>) {
  const { flujos, token, cuenta } = await configuracion(env)
  if (!token) throw new Error('Sin token de Instagram en el panel')
  const usuario = String(v.from?.username || '')
  const autorId = String(v.from?.id || '')
  if (cuenta && autorId === cuenta) return // nuestros propios comentarios
  const texto = String(v.text || '')
  const mediaId = String(v.media?.id || '')
  let flujo: Flujo | undefined
  for (const f of flujos) {
    if (contienePalabra(texto, f.palabra) && (await reelCoincide(token, f, mediaId))) {
      flujo = f
      break
    }
  }
  if (!flujo) return
  const r = (await panel(env, 'ig_lead', { evento: 'comentario', comentario: v.id, usuario, igsid: autorId, flujo: flujo.id, palabra: flujo.palabra, texto, reel: mediaId })) as { repetido?: boolean }
  if (r.repetido) return
  const apertura = flujo.apertura || `¡Hola${usuario ? ' @' + usuario : ''}! Toca el botón y te mando el enlace 👇`
  await graph(token, 'me/messages', { recipient: { comment_id: v.id }, message: botonPostback(apertura, 'Enviar enlace', flujo.id) })
  if (flujo.respuestaPublica) await graph(token, `${v.id}/replies`, { message: flujo.respuestaPublica }).catch(() => null)
}

// ── Paso 2: toca el botón (postback) o escribe la palabra por mensaje ─
async function alMensaje(env: Env, m: Record<string, any>) {
  const { flujos, token, cuenta } = await configuracion(env)
  const igsid = String(m.sender?.id || '')
  if (!igsid || igsid === cuenta || m.message?.is_echo) return
  let flujo: Flujo | undefined
  const payload = String(m.postback?.payload || m.message?.quick_reply?.payload || '')
  if (payload.startsWith('FLUJO:')) flujo = flujos.find((f) => f.id === payload.slice(6))
  else if (m.message?.text) flujo = flujos.find((f) => contienePalabra(m.message.text, f.palabra))
  if (!flujo) return

  const perfil = await graph(token, `${igsid}?fields=username,is_user_follow_business`).catch(() => ({}) as Record<string, unknown>)
  const usuario = String(perfil.username || '')
  const sigue = perfil.is_user_follow_business === true
  if (sigue) {
    const url = conUtm(flujo.enlace, flujo.id, usuario)
    await graph(token, 'me/messages', { recipient: { id: igsid }, message: botonEnlace(`¡Aquí lo tienes${usuario ? ', @' + usuario : ''}! 👇`, flujo.boton || 'Ver más', url) })
    await panel(env, 'ig_lead', { evento: 'enlace', igsid, usuario, flujo: flujo.id, sigue: 'Sí', enlace: url })
  } else {
    const txt = flujo.noSigue || 'Para enviártelo, primero síguenos 🙌 Cuando nos sigas, vuelve a tocar el botón.'
    await graph(token, 'me/messages', { recipient: { id: igsid }, message: botonPostback(txt, 'Ya los sigo', flujo.id) })
    await panel(env, 'ig_lead', { evento: 'no_sigue', igsid, usuario, flujo: flujo.id, sigue: 'No' })
  }
}

// ── Rutas ─────────────────────────────────────────────────────────────
export const onRequestGet = async ({ request, env }: Ctx) => {
  const u = new URL(request.url)
  if (u.searchParams.get('hub.mode') === 'subscribe' && env.IG_VERIFY_TOKEN && u.searchParams.get('hub.verify_token') === env.IG_VERIFY_TOKEN) {
    return new Response(u.searchParams.get('hub.challenge') || '', { status: 200 })
  }
  return new Response('Prohibido', { status: 403 })
}

export const onRequestPost = async ({ request, env, waitUntil }: Ctx) => {
  const cuerpo = await request.text()
  if (!env.IG_APP_SECRET) return new Response('Sin configurar', { status: 503 })
  const firma = (request.headers.get('x-hub-signature-256') || '').replace(/^sha256=/, '')
  if (!firma || firma !== (await hmacHex(env.IG_APP_SECRET, cuerpo))) return new Response('Firma no válida', { status: 401 })

  let b: { object?: string; entry?: Array<Record<string, any>> }
  try {
    b = JSON.parse(cuerpo)
  } catch {
    return new Response('JSON', { status: 400 })
  }
  const tareas: Promise<unknown>[] = []
  for (const e of b.entry || []) {
    for (const c of e.changes || []) if (c.field === 'comments' && c.value) tareas.push(alComentario(env, c.value))
    for (const m of e.messaging || []) tareas.push(alMensaje(env, m))
  }
  // Instagram exige respuesta rápida: contestamos ya y seguimos trabajando en segundo plano.
  waitUntil(Promise.allSettled(tareas).then((rs) => rs.forEach((r) => r.status === 'rejected' && console.error('IG', r.reason))))
  return new Response('OK', { status: 200 })
}
