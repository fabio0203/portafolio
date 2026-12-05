// GET /api/pedido?ref=… → estado de un pedido para la página de después del pago (<producto>/empezar/).
// Pregunta al panel de Alfred (pestaña Web Ventas). El enlace del instalador solo sale si el pedido
// está pagado y es de descarga; vive en una variable de Cloudflare, no en el repositorio (que es público).
import { type Env, preguntarPanel, json } from '../../server/tropipay'

interface Estado {
  estado: 'pagado' | 'esperando' | 'desconocido'
  producto?: string
  entrega?: string
}

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }) => {
  const ref = (new URL(request.url).searchParams.get('ref') || '').trim()
  // Las referencias las crea /api/checkout: producto-plan-entrega-aleatorio
  if (!/^[a-z0-9-]{24,80}$/.test(ref)) return json({ estado: 'desconocido' })

  const r = await preguntarPanel<Estado>(env, 'estado_pedido', { referencia: ref })
  if (!r || r.estado !== 'pagado') return json({ estado: r?.estado === 'esperando' ? 'esperando' : 'desconocido' })

  const producto = ref.split('-')[0]
  const esDescarga = /descarga/i.test(r.entrega || '') || ref.split('-')[2] === 'descarga'
  const enlace = producto === 'fitmanager' ? env.DESCARGA_FITMANAGER : producto === 'astrogestion' ? env.DESCARGA_ASTROGESTION : ''
  return json({ estado: 'pagado', entrega: esDescarga ? 'descarga' : 'nube', descarga: esDescarga && enlace ? enlace : '' })
}
