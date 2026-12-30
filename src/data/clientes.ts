// ─── PÁGINA DE CLIENTES (/clientes) ──────────────────────────────────
// Los dos trabajos más significativos de Almanac, contados fase por fase (decisión de Fabio, 10-12-2026).
// Solo hechos reales. Sin importes: se enseña el alcance del trabajo, no lo que pagó cada cliente.
import type { Metric } from './content'

export interface Fase {
  nombre: string
  texto: string
}

export interface Cliente {
  id: string
  empresa: string
  sector: string
  titular: string
  /** Quién nos contactó */
  persona: string
  cargo: string
  partida: string
  fases: Fase[]
  entregado: string[]
  cifras: Metric[]
  testimonio?: string
  testimonioDe?: string
  fotos: string[]
  enlace?: string
  enlaceTexto?: string
}

interface Textos {
  titulo: string
  kicker: string
  h1: string
  h1b: string
  intro: string
  contacto: string
  partida: string
  fases: string
  entregado: string
  cifras: string
  cierreTitulo: string
  cierreTexto: (min: string) => string
  cierreBoton: string
  cierreBoton2: string
  enLaPortada: string
}

export const CLIENTES: Record<'es' | 'en', { textos: Textos; clientes: Cliente[] }> = {
  es: {
    textos: {
      titulo: 'Clientes · Almanac',
      kicker: 'Clientes',
      h1: 'Dos proyectos',
      h1b: 'construidos desde cero.',
      intro: 'Los dos trabajos más significativos de Almanac: quién nos llamó, de dónde partimos y cada fase hasta dejarlo funcionando.',
      contacto: 'Quién nos contactó',
      partida: 'Punto de partida',
      fases: 'Las fases del proyecto',
      entregado: 'Lo que se entregó',
      cifras: 'En cifras',
      cierreTitulo: '¿El siguiente proyecto es el tuyo?',
      cierreTexto: (min) => `Trabajamos por fases, con el plan completo desde el primer día. Proyectos a medida desde ${min} USD.`,
      cierreBoton: 'Pedir presupuesto',
      cierreBoton2: 'Hablemos',
      enLaPortada: 'Ver cómo se hizo cada proyecto',
    },
    clientes: [
      {
        id: 'pacunato',
        empresa: 'Pacunato S.A.',
        sector: 'Importación y exportación',
        titular: 'De invisible a referente en su sector',
        persona: 'Natividad',
        cargo: 'Directora ejecutiva de Pacunato S.A.',
        partida:
          'La empresa no tenía ninguna presencia digital: quien buscaba sus servicios en internet no la encontraba. Tenían su logo. Todo lo demás se hizo desde cero.',
        fases: [
          { nombre: 'Punto de partida', texto: 'Su logo era lo único que existía. No había web, ni textos, ni presencia en Google.' },
          { nombre: 'Diseño de interfaz', texto: 'Diseñamos la web completa desde cero a partir de ese logo: estructura, estilo y las páginas de servicios, cotización y nosotros.' },
          { nombre: 'Desarrollo', texto: 'Construimos un sitio rápido y pensado para convertir visitas en solicitudes: carga en menos de un segundo.' },
          { nombre: 'Posicionamiento en Google', texto: 'Estrategia SEO completa para que la empresa aparezca cuando alguien busca lo que ofrece.' },
          { nombre: 'Captación y seguimiento', texto: 'Automatizaciones de correo y un recurso descargable para captar clientes potenciales y no dejar ninguno sin respuesta.' },
        ],
        entregado: [
          'Sitio web a medida, optimizado para conversión',
          'Estrategia SEO integral',
          'Automatizaciones de correo',
          'Recurso descargable para captar clientes potenciales',
        ],
        cifras: [
          { prefix: '#', value: 1, suffix: '', label: 'En Google dentro de su sector, cuando llevábamos su SEO' },
          { value: 5, suffix: '', label: 'Palabras clave en primeras posiciones, en esa etapa' },
          { value: 95, suffix: '%', label: 'Rendimiento GTMetrix (calificación A)' },
          { display: '<1s', value: 0, suffix: '', label: 'Tiempo de carga' },
        ],
        testimonio:
          'La página está excelente, de verdad que sí. Gracias por tu talento, eres todo un profesional. Está todo muy bien, estamos de acuerdo todos.',
        testimonioDe: 'Pacunato S.A.',
        fotos: ['/pacunato.png', '/proyectos/pacunato-servicios.webp', '/proyectos/pacunato-cotizacion.webp', '/proyectos/pacunato-nosotros.webp'],
      },
      {
        id: 'cubanexuss',
        empresa: 'Cubanexuss',
        sector: 'Plataforma de inversión',
        titular: 'De una idea a una plataforma en producción',
        persona: 'Seniel Peña Cruz',
        cargo: 'Fundador de Cubanexuss',
        partida:
          'Había una idea y ningún producto: una plataforma que conectara proyectos y negocios en Cuba con inversionistas y con la diáspora, capaz de registrar usuarios de dos tipos, cobrarles una suscripción y ordenar la información que un inversionista necesita para confiar.',
        fases: [
          { nombre: 'Plan completo', texto: 'Antes de empezar, el cliente recibió el mapa de todas las fases del proyecto, con el plazo de cada una.' },
          { nombre: 'Fase 1 · Diseño', texto: 'Diseño completo de la plataforma en dos semanas, con su propio contrato.' },
          { nombre: 'Fase 2 · Desarrollo', texto: 'Construcción de la plataforma, con una revisión con el cliente cada dos semanas para que no hubiera sorpresas.' },
          { nombre: 'Lanzamiento', texto: 'La plataforma está abierta al público desde septiembre de 2026.' },
          { nombre: 'Fase 3 · Mantenimiento', texto: 'Mantenimiento mensual: dominio, hosting, correo, herramientas de posicionamiento y mejoras.' },
        ],
        entregado: [
          'Registro por perfil de promotor o inversionista, cada uno con sus planes de suscripción',
          'Catálogo de oportunidades de inversión y mapa por provincias',
          'Biblioteca de normativas cubanas clasificadas, con su fuente y su enlace oficial',
          'Paneles de administración y de consultores',
          'Cuestionario público y aviso al equipo cuando entra un interesado',
          'Portada con animaciones a medida',
        ],
        cifras: [
          { value: 2, suffix: '', label: 'Fases con su propio contrato: diseño y desarrollo' },
          { value: 31, suffix: '', label: 'Normativas cubanas cargadas y clasificadas' },
          { value: 7, suffix: '', label: 'Planes de suscripción: 3 de promotor y 4 de inversionista' },
          { value: 3, suffix: '', label: 'Paneles de gestión' },
        ],
        fotos: ['/proyectos/cubanexuss-inicio.webp', '/proyectos/cubanexuss-inicio-sesion.webp'],
        enlace: 'https://cubanexuss.com',
        enlaceTexto: 'Ver cubanexuss.com',
      },
    ],
  },
  en: {
    textos: {
      titulo: 'Clients · Almanac',
      kicker: 'Clients',
      h1: 'Two projects',
      h1b: 'built from scratch.',
      intro: 'Almanac’s two most significant projects: who called us, where we started and every phase until it was up and running.',
      contacto: 'Who contacted us',
      partida: 'Starting point',
      fases: 'Project phases',
      entregado: 'What we delivered',
      cifras: 'In numbers',
      cierreTitulo: 'Is the next project yours?',
      cierreTexto: (min) => `We work in phases, with the full plan from day one. Custom projects from ${min} USD.`,
      cierreBoton: 'Get a quote',
      cierreBoton2: 'Let’s talk',
      enLaPortada: 'See how each project was built',
    },
    clientes: [
      {
        id: 'pacunato',
        empresa: 'Pacunato S.A.',
        sector: 'Import and export',
        titular: 'From invisible to a reference in its sector',
        persona: 'Natividad',
        cargo: 'Executive Director, Pacunato S.A.',
        partida:
          'The company had no digital presence at all: anyone searching for its services online could not find it. They had their logo. Everything else was built from scratch.',
        fases: [
          { nombre: 'Starting point', texto: 'Their logo was the only thing that existed. No website, no copy, no presence on Google.' },
          { nombre: 'Interface design', texto: 'We designed the whole website from scratch around that logo: structure, style and the services, quote and about pages.' },
          { nombre: 'Development', texto: 'We built a fast site made to turn visits into requests: it loads in under a second.' },
          { nombre: 'Google ranking', texto: 'A full SEO strategy so the company shows up when someone searches for what it offers.' },
          { nombre: 'Lead capture and follow-up', texto: 'Email automations and a downloadable resource to capture leads and leave none unanswered.' },
        ],
        entregado: [
          'Custom website, optimized for conversion',
          'Full SEO strategy',
          'Email automations',
          'Downloadable resource to capture leads',
        ],
        cifras: [
          { prefix: '#', value: 1, suffix: '', label: 'On Google within its sector, while we ran its SEO' },
          { value: 5, suffix: '', label: 'Keywords in top positions, during that period' },
          { value: 95, suffix: '%', label: 'GTMetrix performance (grade A)' },
          { display: '<1s', value: 0, suffix: '', label: 'Load time' },
        ],
        testimonio:
          'The website is excellent, it truly is. Thank you for your talent, you are a true professional. Everything is great, we all agree.',
        testimonioDe: 'Pacunato S.A.',
        fotos: ['/pacunato.png', '/proyectos/pacunato-servicios.webp', '/proyectos/pacunato-cotizacion.webp', '/proyectos/pacunato-nosotros.webp'],
      },
      {
        id: 'cubanexuss',
        empresa: 'Cubanexuss',
        sector: 'Investment platform',
        titular: 'From an idea to a platform in production',
        persona: 'Seniel Peña Cruz',
        cargo: 'Founder of Cubanexuss',
        partida:
          'There was an idea and no product: a platform to connect projects and businesses in Cuba with investors and the diaspora, able to register two kinds of users, charge them a subscription and organize the information an investor needs in order to trust.',
        fases: [
          { nombre: 'Full plan', texto: 'Before starting, the client received the map of every phase of the project, with the timeline for each.' },
          { nombre: 'Phase 1 · Design', texto: 'Full design of the platform in two weeks, under its own contract.' },
          { nombre: 'Phase 2 · Development', texto: 'Building the platform, with a client review every two weeks so there were no surprises.' },
          { nombre: 'Launch', texto: 'The platform has been open to the public since September 2026.' },
          { nombre: 'Phase 3 · Maintenance', texto: 'Monthly maintenance: domain, hosting, email, ranking tools and improvements.' },
        ],
        entregado: [
          'Sign-up as project owner or investor, each with its own subscription plans',
          'Catalog of investment opportunities and a map by province',
          'Library of classified Cuban regulations, with source and official link',
          'Admin and consultant dashboards',
          'Public questionnaire and a notice to the team when a lead comes in',
          'Home page with custom animations',
        ],
        cifras: [
          { value: 2, suffix: '', label: 'Phases, each with its own contract: design and development' },
          { value: 31, suffix: '', label: 'Cuban regulations loaded and classified' },
          { value: 7, suffix: '', label: 'Subscription plans: 3 for project owners, 4 for investors' },
          { value: 3, suffix: '', label: 'Management dashboards' },
        ],
        fotos: ['/proyectos/cubanexuss-inicio.webp', '/proyectos/cubanexuss-inicio-sesion.webp'],
        enlace: 'https://cubanexuss.com',
        enlaceTexto: 'Visit cubanexuss.com',
      },
    ],
  },
}
