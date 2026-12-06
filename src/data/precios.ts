// ─── PRECIOS DE LOS PRODUCTOS ────────────────────────────────────────
// Única fuente de precios: la usan la web (para mostrarlos) y la función de cobro
// (functions/api/checkout.ts), que es la que decide cuánto se cobra en TropiPay.
// Un precio en null = "a consultar": el botón abre WhatsApp en vez del pago.
// Importes en dólares (USD), sin céntimos: 29 = 29,00 USD.

export type ProductoId = 'astrogestion' | 'fitmanager'
export type PlanId = 'mensual' | 'anual'
export type EntregaId = 'nube' | 'descarga'

export const MONEDA = 'USD'

/** Cobro con tarjeta en la web. Apagado hasta que exista la cuenta de empresa de TropiPay (decisión de Fabio, 6-12-2026):
 *  mientras tanto todo pedido se cierra por WhatsApp. Para encenderlo: true, y las credenciales en Cloudflare. */
export const PAGO_EN_LINEA = false

// Precios decididos por Fabio el 5-12-2026 (suscripción mensual). El plan anual sigue sin precio.
export const PRECIOS: Record<ProductoId, Record<PlanId, number | null>> = {
  astrogestion: { mensual: 29, anual: null },
  fitmanager: { mensual: 20, anual: null },
}

/** Landing de cada producto dentro de la web. La página de después del pago es <ruta>empezar/. */
export const RUTAS: Record<ProductoId, string> = {
  astrogestion: '/astrogestion/',
  fitmanager: '/fitmanager/',
}

export const ENTREGAS: Record<ProductoId, EntregaId[]> = {
  astrogestion: ['nube', 'descarga'],
  fitmanager: ['nube', 'descarga'],
}

export const NOMBRES: Record<ProductoId, string> = {
  astrogestion: 'AstroGestion',
  fitmanager: 'FitManager',
}
