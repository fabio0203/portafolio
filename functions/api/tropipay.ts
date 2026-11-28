// POST /api/tropipay → notificación de TropiPay (urlNotification).
// Solo se da por pagado si la firma es correcta; entonces se avisa al panel de Alfred.
import { type Env, firmaValida, avisarPanel, json } from '../../server/tropipay'

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let b: { status?: string; data?: Record<string, unknown> }
  try {
    b = (await request.json()) as typeof b
  } catch {
    return json({ ok: false }, 400)
  }
  const d = b.data || {}
  const codigo = String(d.bankOrderCode ?? '')
  const importeOriginal = d.originalCurrencyAmount ?? ''
  const firma = String(d.signature ?? '')
  if (!(await firmaValida(env, codigo, importeOriginal as string, firma))) {
    console.warn('TropiPay: firma no válida', codigo)
    return json({ ok: false }, 401)
  }
  const estado = String(b.status || '').toUpperCase()
  if (estado !== 'OK') return json({ ok: true, ignorado: estado || 'sin_estado' })

  const centimos = Number(importeOriginal)
  await avisarPanel(env, {
    tipo: 'pago',
    referencia: String(d.reference ?? ''),
    codigo,
    importe: Number.isFinite(centimos) ? centimos / 100 : 0,
    moneda: String(d.originalCurrency ?? d.currency ?? 'USD'),
  })
  return json({ ok: true })
}
