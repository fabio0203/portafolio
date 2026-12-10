// Paquetes de Almanac: tres niveles (bueno · mejor · el mejor).
// Cada presupuesto se hace a la medida del negocio a partir de unas preguntas de sí o no.
// Desde el 10-12-2026 se enseña el precio mínimo de un proyecto a medida y el formulario pide el presupuesto (src/data/precios.ts).

export type IdPaquete = 'web' | 'sistema' | 'completo'

export interface Pregunta {
  id: string
  texto: string
}

export interface Paquete {
  id: IdPaquete
  nivel: string
  nombre: string
  frase: string
  incluye: string[]
  destacado?: boolean
  exclusivo?: boolean
  preguntas: Pregunta[]
}

interface TextosPaquetes {
  kicker: string
  titulo: string
  titulo2: string
  nota: string
  boton: string
  destacado: string
  exclusivo: string
  todoLoDe: (n: string) => string
  // Formulario
  paso1: string
  paso2: string
  si: string
  no: string
  siguiente: string
  atras: string
  negocio: string
  negocioAyuda: string
  web: string
  nombre: string
  whatsapp: string
  correo: string
  unaVia: string
  faltan: string
  enviar: string
  enviando: string
  okTitulo: string
  okTexto: string
  error: string
  prefieres: string
  // Rescate al cerrar sin terminar
  rescateTitulo: string
  rescateTexto: string
  noGracias: string
  volver: string
  mensajeWhatsApp: (paquete: string) => string
  // Precio mínimo y presupuesto
  minimo: (min: string) => string
  minimoMenos: (desde: number) => string
  verSistemas: string
  invertir: string
  invertirAyuda: string
  menosDe: (n: string) => string
  entre: (a: string, b: string) => string
  masDe: (n: string) => string
  faltaInvertir: string
  notaMenos: (min: string, desde: number) => string
  contarIdea: string
  queNecesitas: string
  queNecesitasEj: string
  faltaNecesidad: string
  etiquetaNecesidad: string
  ideaTitulo: string
  ideaPaso1: string
  ideaEtiqueta: string
  ideaWhatsApp: string
  etiquetaPresupuesto: string
}

const es: { textos: TextosPaquetes; paquetes: Paquete[] } = {
  textos: {
    kicker: 'Paquetes',
    titulo: 'Elige cómo empezar.',
    titulo2: 'Cada presupuesto se hace a la medida de tu negocio.',
    nota: 'Respondes unas preguntas de sí o no (menos de un minuto) y te enviamos tu presupuesto personalizado. Todo se ajusta a lo que tu negocio necesita de verdad.',
    boton: 'Pedir presupuesto',
    destacado: 'El más pedido',
    exclusivo: 'Experiencia completa',
    todoLoDe: (n) => `Todo lo de ${n}`,
    paso1: 'Cuéntanos de tu negocio',
    paso2: '¿A dónde te enviamos el presupuesto?',
    si: 'Sí',
    no: 'No',
    siguiente: 'Siguiente',
    atras: 'Atrás',
    negocio: 'Nombre de tu negocio o a qué se dedica',
    negocioAyuda: 'Con eso lo investigamos nosotros.',
    web: 'Tu web actual',
    nombre: 'Tu nombre',
    whatsapp: 'WhatsApp (con código de país)',
    correo: 'Correo',
    unaVia: 'Déjanos al menos un WhatsApp o un correo.',
    faltan: 'Escribe tu nombre y el de tu negocio (o tu web).',
    enviar: 'Quiero mi presupuesto',
    enviando: 'Enviando…',
    okTitulo: '¡Recibido!',
    okTexto: 'Revisamos tu negocio y te enviamos tu presupuesto personalizado en menos de 48 horas.',
    error: 'No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.',
    prefieres: '¿Prefieres hablarlo directamente?',
    rescateTitulo: '¿Lo hablamos directamente?',
    rescateTexto: 'Sin formularios: escríbenos y te preparamos el presupuesto por ahí.',
    noGracias: 'No, gracias',
    volver: 'Volver al formulario',
    mensajeWhatsApp: (p) => `Hola Almanac, quiero un presupuesto del paquete "${p}"`,
    minimo: (min) => `Proyectos a medida desde ${min} USD.`,
    minimoMenos: (d) => `¿Tu presupuesto es menor? Cuéntanos qué necesitas y vemos qué encaja, o mira nuestros sistemas listos desde ${d} USD al mes.`,
    contarIdea: 'Contar lo que necesito',
    queNecesitas: '¿Qué necesitas? Cuéntanoslo con tus palabras.',
    queNecesitasEj: 'Ej.: una web sencilla para mi estudio de arquitectura',
    faltaNecesidad: 'Cuéntanos en una frase qué necesitas, para saber cómo ayudarte.',
    etiquetaNecesidad: 'Necesita',
    ideaTitulo: 'Cuéntanos qué necesitas',
    ideaPaso1: 'Dinos qué necesitas y cuánto quieres invertir. Te decimos qué encaja contigo.',
    ideaEtiqueta: 'Idea propia',
    ideaWhatsApp: 'Hola Almanac, quiero contarles lo que necesito',
    verSistemas: 'Ver sistemas listos',
    invertir: '¿Cuánto quieres invertir en este proyecto?',
    invertirAyuda: 'En dólares (USD). Así te proponemos algo que encaje.',
    menosDe: (n) => `Menos de ${n}`,
    entre: (a, b) => `${a} a ${b}`,
    masDe: (n) => `Más de ${n}`,
    faltaInvertir: 'Elige cuánto quieres invertir para continuar.',
    notaMenos: (min, d) => `Los proyectos a medida empiezan en ${min} USD, pero no te vayas: cuéntanos abajo qué necesitas y vemos qué podemos hacer con tu presupuesto. Si lo que buscas es un sistema de gestión ya hecho, los tenemos desde ${d} USD al mes.`,
    etiquetaPresupuesto: 'Presupuesto',
  },
  paquetes: [
    {
      id: 'web',
      nivel: 'Esencial',
      nombre: 'Web profesional',
      frase: 'Tu negocio en internet, con una web hecha a la medida de tu marca.',
      incluye: [
        'Diseño y desarrollo de tu web con tu identidad visual',
        'Pensada para móvil, rápida y con botón de WhatsApp',
        'Publicada con tu dominio propio',
      ],
      preguntas: [
        { id: 'tieneWeb', texto: '¿Ya tienes página web?' },
        { id: 'identidad', texto: '¿Tienes identidad visual (logo y colores)?' },
        { id: 'dominio', texto: '¿Tienes dominio propio (tunegocio.com)?' },
        { id: 'contacto', texto: '¿Quieres que tus clientes te escriban o reserven desde la web?' },
      ],
    },
    {
      id: 'sistema',
      nivel: 'Negocio',
      nombre: 'Web + Sistema de gestión',
      frase: 'Tu web y un sistema para llevar tu negocio, conectados entre sí.',
      destacado: true,
      incluye: [
        'Sistema de gestión a la medida de tu negocio',
        'Los datos viajan solos entre la web y el sistema',
        'Clientes, reservas, ventas o inventario en un solo lugar',
      ],
      preguntas: [
        { id: 'tieneWeb', texto: '¿Ya tienes página web?' },
        { id: 'sistema', texto: '¿Usas hoy algún sistema de gestión?' },
        { id: 'excelPapel', texto: '¿Llevas las cuentas en Excel o en papel?' },
        { id: 'reservas', texto: '¿Trabajas con citas o reservas?' },
        { id: 'inventario', texto: '¿Vendes productos o llevas inventario?' },
        { id: 'pagos', texto: '¿Quieres cobrar en línea?' },
      ],
    },
    {
      id: 'completo',
      nivel: 'Premium',
      nombre: 'Marca completa',
      frase: 'El viaje completo: de tu marca a tu plataforma, lista para que te encuentren.',
      exclusivo: true,
      incluye: [
        'Identidad visual: logo, paleta de colores, tipografías y mockups',
        'Diseño UI/UX de toda la plataforma',
        'Posicionamiento SEO en Google y en Google Maps',
      ],
      preguntas: [
        { id: 'identidad', texto: '¿Tienes ya logo o identidad visual?' },
        { id: 'tieneWeb', texto: '¿Ya tienes página web?' },
        { id: 'sistema', texto: '¿Usas hoy algún sistema de gestión?' },
        { id: 'excelPapel', texto: '¿Llevas las cuentas en Excel o en papel?' },
        { id: 'maps', texto: '¿Te encuentran hoy en Google Maps?' },
        { id: 'pagos', texto: '¿Quieres cobrar en línea?' },
      ],
    },
  ],
}

const en: typeof es = {
  textos: {
    kicker: 'Packages',
    titulo: 'Choose how to start.',
    titulo2: 'Every quote is tailored to your business.',
    nota: 'Answer a few yes-or-no questions (under a minute) and we’ll send you a personalised quote. Everything adapts to what your business really needs.',
    boton: 'Get a quote',
    destacado: 'Most popular',
    exclusivo: 'Full experience',
    todoLoDe: (n) => `Everything in ${n}`,
    paso1: 'Tell us about your business',
    paso2: 'Where should we send your quote?',
    si: 'Yes',
    no: 'No',
    siguiente: 'Next',
    atras: 'Back',
    negocio: 'Your business name or what it does',
    negocioAyuda: 'We’ll research it ourselves.',
    web: 'Your current website',
    nombre: 'Your name',
    whatsapp: 'WhatsApp (with country code)',
    correo: 'Email',
    unaVia: 'Leave at least a WhatsApp number or an email.',
    faltan: 'Add your name and your business name (or website).',
    enviar: 'Send me my quote',
    enviando: 'Sending…',
    okTitulo: 'Got it!',
    okTexto: 'We’ll review your business and send you a personalised quote within 48 hours.',
    error: 'It couldn’t be sent. Try again or message us on WhatsApp.',
    prefieres: 'Rather talk it through?',
    rescateTitulo: 'Shall we just talk?',
    rescateTexto: 'No forms: message us and we’ll prepare your quote there.',
    noGracias: 'No, thanks',
    volver: 'Back to the form',
    mensajeWhatsApp: (p) => `Hi Almanac, I’d like a quote for the "${p}" package`,
    minimo: (min) => `Custom projects from ${min} USD.`,
    minimoMenos: (d) => `Smaller budget? Tell us what you need and we’ll see what fits, or look at our ready-made systems from ${d} USD a month.`,
    contarIdea: 'Tell us what I need',
    queNecesitas: 'What do you need? Tell us in your own words.',
    queNecesitasEj: 'E.g. a simple website for my architecture studio',
    faltaNecesidad: 'Tell us in one sentence what you need, so we know how to help.',
    etiquetaNecesidad: 'Needs',
    ideaTitulo: 'Tell us what you need',
    ideaPaso1: 'Tell us what you need and how much you want to invest. We’ll tell you what fits.',
    ideaEtiqueta: 'Own idea',
    ideaWhatsApp: 'Hi Almanac, I’d like to tell you what I need',
    verSistemas: 'See ready-made systems',
    invertir: 'How much do you want to invest in this project?',
    invertirAyuda: 'In US dollars. It helps us propose something that fits.',
    menosDe: (n) => `Under ${n}`,
    entre: (a, b) => `${a} to ${b}`,
    masDe: (n) => `Over ${n}`,
    faltaInvertir: 'Choose how much you want to invest to continue.',
    notaMenos: (min, d) => `Custom projects start at ${min} USD, but don’t leave: tell us below what you need and we’ll see what we can do with your budget. If you’re after a ready-made management system, we have them from ${d} USD a month.`,
    etiquetaPresupuesto: 'Budget',
  },
  paquetes: [
    {
      ...es.paquetes[0],
      nivel: 'Essential',
      nombre: 'Professional website',
      frase: 'Your business online, with a website built around your brand.',
      incluye: ['Design and build of your website with your visual identity', 'Mobile-first, fast, with a WhatsApp button', 'Published on your own domain'],
      preguntas: [
        { id: 'tieneWeb', texto: 'Do you already have a website?' },
        { id: 'identidad', texto: 'Do you have a visual identity (logo and colours)?' },
        { id: 'dominio', texto: 'Do you have your own domain (yourbusiness.com)?' },
        { id: 'contacto', texto: 'Should customers be able to message you or book from the website?' },
      ],
    },
    {
      ...es.paquetes[1],
      nivel: 'Business',
      nombre: 'Website + Management system',
      frase: 'Your website and a system to run your business, connected to each other.',
      incluye: ['Management system tailored to your business', 'Data flows on its own between the website and the system', 'Customers, bookings, sales or stock in one place'],
      preguntas: [
        { id: 'tieneWeb', texto: 'Do you already have a website?' },
        { id: 'sistema', texto: 'Do you use any management system today?' },
        { id: 'excelPapel', texto: 'Do you keep your books in Excel or on paper?' },
        { id: 'reservas', texto: 'Do you work with appointments or bookings?' },
        { id: 'inventario', texto: 'Do you sell products or manage stock?' },
        { id: 'pagos', texto: 'Do you want to take payments online?' },
      ],
    },
    {
      ...es.paquetes[2],
      nivel: 'Premium',
      nombre: 'Complete brand',
      frase: 'The full journey: from your brand to your platform, ready to be found.',
      incluye: ['Visual identity: logo, colour palette, typefaces and mockups', 'UI/UX design of the whole platform', 'SEO on Google and Google Maps'],
      preguntas: [
        { id: 'identidad', texto: 'Do you already have a logo or visual identity?' },
        { id: 'tieneWeb', texto: 'Do you already have a website?' },
        { id: 'sistema', texto: 'Do you use any management system today?' },
        { id: 'excelPapel', texto: 'Do you keep your books in Excel or on paper?' },
        { id: 'maps', texto: 'Can people find you on Google Maps today?' },
        { id: 'pagos', texto: 'Do you want to take payments online?' },
      ],
    },
  ],
}

export const PAQUETES = { es, en }
