// POST /api/checkout → crea un enlace de pago de TropiPay y devuelve { url }.
// El precio lo decide el servidor (src/data/precios.ts), nunca el navegador.
import { PRECIOS, ENTREGAS, MONEDA, NOMBRES, RUTAS, PAGO_EN_LINEA, type ProductoId, type PlanId, type EntregaId } from '../../src/data/precios'
import { type Env, baseTropiPay, tokenTropiPay, avisarPanel, json } from '../../server/tropipay'

const limpio = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, max)

/** GET /api/checkout → precios públicos y si el cobro con tarjeta está activo (lo usan las landings). */
export const onRequestGet = async ({ env }: { env: Env }) =>
  json({ precios: PRECIOS, moneda: MONEDA, pagos: PAGO_EN_LINEA && Boolean(env.TROPIPAY_CLIENT_ID && env.TROPIPAY_CLIENT_SECRET) })

/** Trozo aleatorio para que la referencia de un pedido no se pueda adivinar. */
const azar = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('')

export const onRequestPost = async ({ request, env, waitUntil }: { request: Request; env: Env; waitUntil: (p: Promise<unknown>) => void }) => {
  if (!PAGO_EN_LINEA) return json({ error: 'pagos_no_configurados' }, 503)
  if (!env.TROPIPAY_CLIENT_ID || !env.TROPIPAY_CLIENT_SECRET) return json({ error: 'pagos_no_configurados' }, 503)

  let b: Record<string, unknown>
  try {
    b = (await request.json()) as Record<string, unknown>
  } catch {
    return json({ error: 'json' }, 400)
  }
  const producto = b.producto as ProductoId
  const plan = b.plan as PlanId
  const entrega = b.entrega as EntregaId
  if (!(producto in PRECIOS) || !(plan in PRECIOS[producto]) || !ENTREGAS[producto].includes(entrega)) return json({ error: 'producto' }, 400)
  const precio = PRECIOS[producto][plan]
  if (!precio) return json({ error: 'precio_a_consultar' }, 409)

  const nombre = limpio(b.nombre, 80)
  const correo = limpio(b.correo, 120)
  const telefono = limpio(b.telefono, 40)
  if (!nombre || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)) return json({ error: 'datos' }, 400)
  const idioma = b.idioma === 'en' ? 'en' : 'es'

  const sitio = new URL(request.url).origin
  const ref = `${producto}-${plan}-${entrega}-${Date.now().toString(36)}${azar()}`
  const nombrePlan = plan === 'mensual' ? (idioma === 'es' ? 'Mensual' : 'Monthly') : idioma === 'es' ? 'Anual' : 'Yearly'
  const nombreEntrega = entrega === 'nube' ? (idioma === 'es' ? 'En la nube' : 'Cloud') : idioma === 'es' ? 'Descarga' : 'Download'

  try {
    const token = await tokenTropiPay(env)
    const r = await fetch(`${baseTropiPay(env)}/api/v3/paymentcards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        reference: ref,
        concept: `${NOMBRES[producto]} · ${nombrePlan}`,
        description: `${NOMBRES[producto]} · ${nombrePlan} · ${nombreEntrega} · Almanac`,
        amount: Math.round(precio * 100),
        currency: MONEDA,
        singleUse: true,
        favorite: false,
        reasonId: 4,
        expirationDays: 0,
        lang: idioma,
        urlSuccess: `${sitio}${RUTAS[producto]}empezar/?entrega=${entrega}&ref=${encodeURIComponent(ref)}`,
        urlFailed: `${sitio}${RUTAS[producto]}?pago=fallido#precio`,
        urlNotification: `${sitio}/api/tropipay`,
        serviceDate: new Date().toISOString().slice(0, 10),
        directPayment: true,
        client: null,
      }),
    })
    const texto = await r.text()
    if (!r.ok) {
      console.error('TropiPay paymentcards', r.status, texto.slice(0, 300))
      return json({ error: 'tropipay' }, 502)
    }
    const d = JSON.parse(texto) as { shortUrl?: string; paymentUrl?: string; url?: string }
    const url = d.shortUrl || d.paymentUrl || d.url
    if (!url) return json({ error: 'tropipay_sin_url' }, 502)

    // Deja el pedido apuntado en el panel de Alfred ("Esperando pago") sin hacer esperar al cliente.
    waitUntil(
      avisarPanel(env, {
        tipo: 'pedido',
        referencia: ref,
        producto: NOMBRES[producto],
        plan: nombrePlan,
        entrega: entrega === 'nube' ? 'Nube' : 'Descarga',
        importe: precio,
        moneda: MONEDA,
        nombre,
        correo,
        telefono,
      }),
    )
    return json({ url, referencia: ref })
  } catch (e) {
    console.error('checkout', e)
    return json({ error: 'tropipay' }, 502)
  }
}
