// Utilidades compartidas de TropiPay para las funciones de Cloudflare Pages.
// (Fuera de /functions para que no se publique como ruta.)

export interface Env {
  TROPIPAY_CLIENT_ID: string
  TROPIPAY_CLIENT_SECRET: string
  /** "produccion" (por defecto) o "pruebas" (sandbox.tropipay.me) */
  TROPIPAY_ENTORNO?: string
  /** URL /exec del Apps Script del panel de Alfred */
  APPS_SCRIPT_URL?: string
  /** La misma clave guardada como CLAVE en las propiedades del Apps Script */
  APPS_SCRIPT_CLAVE?: string
  /** Enlace del instalador de cada producto. Solo se entrega a pedidos pagados (nunca va en el repositorio). */
  DESCARGA_FITMANAGER?: string
  DESCARGA_ASTROGESTION?: string
}

export const baseTropiPay = (env: Env) =>
  (env.TROPIPAY_ENTORNO || '').toLowerCase().startsWith('prueba') ? 'https://sandbox.tropipay.me' : 'https://www.tropipay.com'

let tokenCache: { valor: string; hasta: number; base: string } | null = null

export async function tokenTropiPay(env: Env): Promise<string> {
  const base = baseTropiPay(env)
  if (tokenCache && tokenCache.base === base && tokenCache.hasta > Date.now()) return tokenCache.valor
  const r = await fetch(`${base}/api/v3/access/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: env.TROPIPAY_CLIENT_ID,
      client_secret: env.TROPIPAY_CLIENT_SECRET,
      grant_type: 'client_credentials',
    }),
  })
  if (!r.ok) throw new Error(`TropiPay token ${r.status}: ${(await r.text()).slice(0, 200)}`)
  const j = (await r.json()) as { access_token: string; expires_in?: number }
  tokenCache = { valor: j.access_token, base, hasta: Date.now() + Math.max(60, (j.expires_in || 3600) - 120) * 1000 }
  return j.access_token
}

export async function sha256Hex(texto: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Firma de las notificaciones de TropiPay: sha256(bankOrderCode + clientId + clientSecret + originalCurrencyAmount). */
export async function firmaValida(env: Env, bankOrderCode: string, originalCurrencyAmount: string | number, firma: string) {
  if (!bankOrderCode || !firma) return false
  const local = await sha256Hex(`${bankOrderCode}${env.TROPIPAY_CLIENT_ID}${env.TROPIPAY_CLIENT_SECRET}${originalCurrencyAmount}`)
  return local === String(firma).toLowerCase()
}

/** Manda un registro de venta al panel de Alfred (acción con clave). Nunca lanza error. */
export async function avisarPanel(env: Env, datos: Record<string, unknown>) {
  if (!env.APPS_SCRIPT_URL || !env.APPS_SCRIPT_CLAVE) return false
  try {
    const r = await fetch(env.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion: 'venta_web', clave: env.APPS_SCRIPT_CLAVE, datos }),
      redirect: 'follow',
    })
    return r.ok
  } catch {
    return false
  }
}

/** Pregunta algo al panel de Alfred (acción con clave) y devuelve su respuesta, o null si no contesta. */
export async function preguntarPanel<T>(env: Env, accion: string, datos: Record<string, unknown>): Promise<T | null> {
  if (!env.APPS_SCRIPT_URL || !env.APPS_SCRIPT_CLAVE) return null
  try {
    const r = await fetch(env.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion, clave: env.APPS_SCRIPT_CLAVE, datos }),
      redirect: 'follow',
    })
    if (!r.ok) return null
    const j = (await r.json()) as { ok?: boolean; resultado?: T }
    return j.ok ? (j.resultado ?? null) : null
  } catch {
    return null
  }
}

export const json = (cuerpo: unknown, status = 200) =>
  new Response(JSON.stringify(cuerpo), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
