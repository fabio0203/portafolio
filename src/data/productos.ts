// ─── PRODUCTOS DE ALMANAC (SaaS) ─────────────────────────────────────
// Textos de cada producto en español e inglés. Los precios van en precios.ts.
// Reseñas: solo de clientes reales y con su permiso. Si la lista está vacía, la sección no se muestra.

import type { Lang } from './content'
import type { ProductoId, PlanId, EntregaId } from './precios'

export interface Resena {
  nombre: string
  negocio: string
  texto: string
}

export interface Producto {
  id: ProductoId
  nombre: string
  acento: string
  tagline: string
  descripcion: string
  paraQuien: string[]
  funciones: { titulo: string; texto: string }[]
  capturas: { src: string; alt: string }[]
  resenas: Resena[]
  faq: { p: string; r: string }[]
}

/** Landing propia de cada producto: el botón de la web lleva aquí. */
export const LANDING: Record<ProductoId, string> = {
  astrogestion: 'https://fabio0203.github.io/almanac/',
  fitmanager: '/fitmanager/',
}
export const esExterna = (url: string) => /^https?:\/\//.test(url)

const capt = (id: ProductoId, nombres: [string, string][]) =>
  nombres.map(([f, alt]) => ({ src: `/productos/${id}/${f}.webp`, alt }))

const es: Record<ProductoId, Producto> = {
  astrogestion: {
    id: 'astrogestion',
    nombre: 'AstroGestion',
    acento: '#6366f1',
    tagline: 'Ventas, inventario y caja de tu tienda, bajo control.',
    descripcion:
      'Vende en pocos pasos, controla el inventario y el stock bajo, registra gastos y merma, cierra la caja y mira tu ganancia real con gráficos claros. Cada empleado ve solo lo que le toca.',
    paraQuien: ['Mercados y minimarkets', 'Tiendas y bodegas', 'Comercios con inventario y varios vendedores'],
    funciones: [
      { titulo: 'Ventas en pocos pasos', texto: 'Pedidos con descuentos y aumentos. Anular o devolver deja un registro aparte: la venta original nunca se toca.' },
      { titulo: 'Inventario y stock bajo', texto: 'Entradas, salidas y transferencias entre almacén y venta. Te avisa cuando un producto llega a su mínimo.' },
      { titulo: 'Gastos y merma', texto: 'Mercancía, merma, gastos operativos y fijos, para saber cuánto pierdes y en qué.' },
      { titulo: 'Cierres de caja y facturas', texto: 'Cierra cada turno con sus números y emite facturas desde el mismo sistema.' },
      { titulo: 'Análisis y reportes', texto: 'Ingresos y ganancia por día, ventas por vendedor, por día de la semana, por hora y por forma de pago.' },
      { titulo: 'Roles y permisos', texto: 'Administrador, Económico y Vendedor ya listos, y puedes crear los tuyos. Cada uno ve solo su parte.' },
    ],
    capturas: capt('astrogestion', [
      ['inicio', 'Inicio de AstroGestion con ventas del mes, ingresos, ganancia neta y stock bajo'],
      ['ventas', 'Pantalla de ventas con nuevo pedido y ventas del día'],
      ['analisis', 'Tendencia de ingresos y ganancia, ventas por día y por hora'],
      ['analisis-gastos', 'Gastos por tipo, evolución de la merma y ventas por vendedor y forma de pago'],
      ['permisos', 'Roles y permisos: Administrador, Económico y Vendedor'],
    ]),
    resenas: [],
    faq: [
      { p: '¿En la nube o instalado?', r: 'Tú eliges. En la nube entras desde el navegador, sin instalar nada. Instalado, lo descargas en tu ordenador y lo activas con tu clave de licencia.' },
      { p: '¿Cómo pago?', r: 'Con tarjeta, de forma segura a través de TropiPay. Pagas el plan que elijas y listo.' },
      { p: '¿Qué pasa después de pagar?', r: 'Te escribimos por correo o WhatsApp con tu acceso (usuario en la nube o enlace de descarga y clave) y te ayudamos a cargar tus productos.' },
      { p: '¿Puedo usarlo con varios empleados?', r: 'Sí. Cada usuario tiene su rol y solo ve los módulos que le permites.' },
    ],
  },
  fitmanager: {
    id: 'fitmanager',
    nombre: 'FitManager',
    acento: '#e5322d',
    tagline: 'La gestión completa de tu gimnasio, en un solo lugar.',
    descripcion:
      'Inscribe clientes, controla sus planes y vencimientos, registra cada cobro y lleva gastos, personal y entrenadores sin hojas de cálculo ni libretas.',
    paraQuien: ['Gimnasios', 'Boxes de CrossFit y estudios funcionales', 'Centros deportivos y de yoga'],
    funciones: [
      { titulo: 'Clientes y membresías', texto: 'Cada cliente con su entrenador, su plan vigente y los días que le quedan. Te avisa cuando un plan vence hoy.' },
      { titulo: 'Planes y paquetes', texto: 'Mensual, trimestral, semestral o anual, cada uno con los servicios que incluye.' },
      { titulo: 'Ventas y cobros', texto: 'Cada pago registrado como pagado o pendiente, con el total del mes a la vista.' },
      { titulo: 'Servicios', texto: 'Sala de pesas, clases grupales, spinning, yoga, natación, nutrición… los que ofrezcas.' },
      { titulo: 'Personal y entrenadores', texto: 'Tu equipo en el sistema y cada cliente asignado a su entrenador.' },
      { titulo: 'Gastos por tipo', texto: 'Sueldos, alquiler, equipamiento, electricidad, publicidad: en qué se va el dinero, con gráfico.' },
    ],
    capturas: capt('fitmanager', [
      ['clientes', 'Lista de clientes con entrenador, plan vigente y días restantes'],
      ['paquetes', 'Paquetes del gimnasio con precio y servicios incluidos'],
      ['ventas', 'Ventas del mes con estado pagado o pendiente'],
      ['gastos', 'Gastos por tipo con gráfico circular'],
    ]),
    resenas: [],
    faq: [
      { p: '¿En la nube o instalado?', r: 'Tú eliges. En la nube entras desde el navegador o el móvil. Instalado, lo descargas y lo activas con tu clave de licencia.' },
      { p: '¿Cómo pago?', r: 'Con tarjeta, de forma segura a través de TropiPay.' },
      { p: '¿Qué pasa después de pagar?', r: 'Te escribimos por correo o WhatsApp con tu acceso y te ayudamos a cargar tus planes y clientes.' },
      { p: '¿Sirve para varios entrenadores?', r: 'Sí. Registras a tu personal y asignas cada cliente a su entrenador.' },
    ],
  },
}

const en: Record<ProductoId, Producto> = {
  astrogestion: {
    ...es.astrogestion,
    tagline: 'Sales, inventory and cash register for your store, under control.',
    descripcion:
      'Sell in a few steps, track inventory and low stock, record expenses and shrinkage, close the register and see your real profit in clear charts. Each employee only sees what they need.',
    paraQuien: ['Markets and minimarkets', 'Stores and corner shops', 'Retailers with inventory and several sellers'],
    funciones: [
      { titulo: 'Sales in a few steps', texto: 'Orders with discounts and surcharges. Voids and returns are recorded separately: the original sale is never changed.' },
      { titulo: 'Inventory and low stock', texto: 'Stock in, stock out and transfers between storage and sales floor. Alerts when a product hits its minimum.' },
      { titulo: 'Expenses and shrinkage', texto: 'Goods, shrinkage, operating and fixed costs, so you know what you lose and where.' },
      { titulo: 'Register closing and invoices', texto: 'Close each shift with its numbers and issue invoices from the same system.' },
      { titulo: 'Analytics and reports', texto: 'Daily revenue and profit, sales by seller, weekday, hour and payment method.' },
      { titulo: 'Roles and permissions', texto: 'Admin, Finance and Seller ready to use, plus your own roles. Everyone sees only their part.' },
    ],
    capturas: capt('astrogestion', [
      ['inicio', 'AstroGestion home with monthly sales, revenue, net profit and low stock'],
      ['ventas', 'Sales screen with new order and today’s sales'],
      ['analisis', 'Revenue and profit trend, sales by weekday and hour'],
      ['analisis-gastos', 'Expenses by type, shrinkage trend, sales by seller and payment method'],
      ['permisos', 'Roles and permissions: Admin, Finance and Seller'],
    ]),
    faq: [
      { p: 'Cloud or installed?', r: 'Your choice. In the cloud you use it from the browser, nothing to install. Installed, you download it and activate it with your license key.' },
      { p: 'How do I pay?', r: 'By card, securely through TropiPay.' },
      { p: 'What happens after I pay?', r: 'We reach out by email or WhatsApp with your access (cloud user, or download link and key) and help you load your products.' },
      { p: 'Can several employees use it?', r: 'Yes. Each user has a role and only sees the modules you allow.' },
    ],
  },
  fitmanager: {
    ...es.fitmanager,
    tagline: 'Your whole gym, managed in one place.',
    descripcion:
      'Sign up members, track their plans and renewals, record every payment and manage expenses, staff and trainers without spreadsheets or notebooks.',
    paraQuien: ['Gyms', 'CrossFit boxes and functional studios', 'Sports and yoga centers'],
    funciones: [
      { titulo: 'Members and memberships', texto: 'Each member with their trainer, current plan and days left. Alerts when a plan expires today.' },
      { titulo: 'Plans and packages', texto: 'Monthly, quarterly, half-year or yearly, each with the services it includes.' },
      { titulo: 'Sales and payments', texto: 'Every payment marked paid or pending, with the month’s total in sight.' },
      { titulo: 'Services', texto: 'Weights, group classes, spinning, yoga, swimming, nutrition… whatever you offer.' },
      { titulo: 'Staff and trainers', texto: 'Your team in the system and each member assigned to a trainer.' },
      { titulo: 'Expenses by type', texto: 'Salaries, rent, equipment, power, ads: where the money goes, in a chart.' },
    ],
    capturas: capt('fitmanager', [
      ['clientes', 'Member list with trainer, current plan and days left'],
      ['paquetes', 'Gym packages with price and included services'],
      ['ventas', 'Monthly sales marked paid or pending'],
      ['gastos', 'Expenses by type with pie chart'],
    ]),
    faq: [
      { p: 'Cloud or installed?', r: 'Your choice. Cloud works from any browser or phone. Installed, you download it and activate it with your license key.' },
      { p: 'How do I pay?', r: 'By card, securely through TropiPay.' },
      { p: 'What happens after I pay?', r: 'We reach out by email or WhatsApp with your access and help you load your plans and members.' },
      { p: 'Does it work with several trainers?', r: 'Yes. Add your staff and assign each member to a trainer.' },
    ],
  },
}

export const productos: Record<Lang, Record<ProductoId, Producto>> = { es, en }
export const ORDEN: ProductoId[] = ['astrogestion', 'fitmanager']

export const textosTienda = {
  es: {
    nav: 'Productos',
    kicker: 'Productos de Almanac',
    titulo: 'Sistemas listos para usar en tu negocio.',
    subtitulo: 'Elige el tuyo, págalo en línea y empieza a usarlo. En la nube o instalado en tu ordenador.',
    verProducto: 'Ver producto',
    quiero: 'Quiero tenerlo',
    paraQuien: 'Pensado para',
    queHace: 'Qué hace por tu negocio',
    capturas: 'Así se ve por dentro',
    planes: 'Planes',
    mensual: 'Mensual',
    anual: 'Anual',
    porMes: '/ mes',
    porAno: '/ año',
    aConsultar: 'Precio a consultar',
    resenas: 'Lo que dicen nuestros clientes',
    faq: 'Preguntas frecuentes',
    cierre: '¿Listo para ordenar tu negocio?',
    nube: 'En la nube',
    nubeTxt: 'Entras desde el navegador. Sin instalar nada.',
    descarga: 'Instalado (descarga)',
    descargaTxt: 'Lo descargas en tu ordenador y lo activas con tu licencia.',
    formTitulo: 'Tu pedido',
    plan: 'Plan',
    entrega: 'Cómo lo quieres',
    nombre: 'Tu nombre',
    correo: 'Correo',
    whatsapp: 'WhatsApp',
    pagar: 'Ir a pagar',
    pagando: 'Preparando el pago…',
    consultar: 'Pedir precio por WhatsApp',
    seguro: 'Pago seguro con tarjeta a través de TropiPay.',
    errorPago: 'No pudimos abrir el pago. Te llevamos a WhatsApp para completarlo.',
    pagoFallido: 'El pago no se completó. Puedes intentarlo de nuevo o escribirnos por WhatsApp.',
    cerrar: 'Cerrar',
    todos: 'Todos los productos',
    graciasTitulo: '¡Gracias por tu compra!',
    graciasTexto: 'Estamos confirmando tu pago con TropiPay. En cuanto se confirme, te escribimos por correo o WhatsApp con tu acceso.',
    graciasNube: 'Recibirás tu usuario y contraseña para entrar desde el navegador.',
    graciasDescarga: 'Recibirás el enlace de descarga y tu clave de licencia.',
    graciasDudas: '¿Alguna duda? Escríbenos',
    volver: 'Volver a la web',
  },
  en: {
    nav: 'Products',
    kicker: 'Almanac products',
    titulo: 'Ready-to-use systems for your business.',
    subtitulo: 'Pick yours, pay online and start using it. In the cloud or installed on your computer.',
    verProducto: 'See product',
    quiero: 'I want it',
    paraQuien: 'Built for',
    queHace: 'What it does for your business',
    capturas: 'A look inside',
    planes: 'Plans',
    mensual: 'Monthly',
    anual: 'Yearly',
    porMes: '/ month',
    porAno: '/ year',
    aConsultar: 'Ask for pricing',
    resenas: 'What our customers say',
    faq: 'FAQ',
    cierre: 'Ready to get your business in order?',
    nube: 'Cloud',
    nubeTxt: 'Use it from your browser. Nothing to install.',
    descarga: 'Installed (download)',
    descargaTxt: 'Download it to your computer and activate it with your license.',
    formTitulo: 'Your order',
    plan: 'Plan',
    entrega: 'How you want it',
    nombre: 'Your name',
    correo: 'Email',
    whatsapp: 'WhatsApp',
    pagar: 'Go to payment',
    pagando: 'Preparing payment…',
    consultar: 'Ask for price on WhatsApp',
    seguro: 'Secure card payment through TropiPay.',
    errorPago: 'We couldn’t open the payment. Taking you to WhatsApp to finish it.',
    pagoFallido: 'The payment didn’t go through. Try again or message us on WhatsApp.',
    cerrar: 'Close',
    todos: 'All products',
    graciasTitulo: 'Thanks for your purchase!',
    graciasTexto: 'We’re confirming your payment with TropiPay. As soon as it’s confirmed, we’ll email or WhatsApp you your access.',
    graciasNube: 'You’ll get a username and password to use it from your browser.',
    graciasDescarga: 'You’ll get the download link and your license key.',
    graciasDudas: 'Questions? Message us',
    volver: 'Back to the website',
  },
}

export type PlanTexto = Record<PlanId, string>
export type EntregaTexto = Record<EntregaId, string>
