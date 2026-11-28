// ─── PRECIOS DE LOS PRODUCTOS ────────────────────────────────────────
// Única fuente de precios: la usan la web (para mostrarlos) y la función de cobro
// (functions/api/checkout.ts), que es la que decide cuánto se cobra en TropiPay.
// Un precio en null = "a consultar": el botón abre WhatsApp en vez del pago.
// Importes en dólares (USD), sin céntimos: 29 = 29,00 USD.

export type ProductoId = 'astrogestion' | 'fitmanager'
export type PlanId = 'mensual' | 'anual'
export type EntregaId = 'nube' | 'descarga'

export const MONEDA = 'USD'

export const PRECIOS: Record<ProductoId, Record<PlanId, number | null>> = {
  astrogestion: { mensual: null, anual: null },
  fitmanager: { mensual: null, anual: null },
}

export const ENTREGAS: Record<ProductoId, EntregaId[]> = {
  astrogestion: ['nube', 'descarga'],
  fitmanager: ['nube', 'descarga'],
}

export const NOMBRES: Record<ProductoId, string> = {
  astrogestion: 'AstroGestion',
  fitmanager: 'FitManager',
}
