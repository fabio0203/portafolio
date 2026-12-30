// ─── CONTENIDO DEL SITIO ─────────────────────────────────────────────
// Cambia aquí para actualizar textos en todo el sitio, en español (es) y en inglés (en).

// ── Ajustes generales ────────────────────────────────────────────────
export const config = {
  // WhatsApp Business de Almanac: solo dígitos, con prefijo de país (53…)
  whatsappNumero: '5354355886',
  whatsappVisible: '+53 5435 5886',
  email: 'almanac.dev.tech@gmail.com',
  // URL de la aplicación web de Apps Script (la misma del panel de Alfred).
  // Vacía = la web funciona igual, pero no mide visitas ni guarda solicitudes.
  apiWeb: 'https://script.google.com/macros/s/AKfycbxU1TfGjob_7YWdADHcXWi0UWn-Mr4h4NYSBE8QPW9oInfJn11AS0OvWwl-B6www20/exec',
  // Diagnóstico gratis (#audit). Vacía = modo simulación (no guarda nada ni crea citas).
  // Cuando Fabio pegue el Codigo.gs de la rama «diagnostico» y haga «Nueva versión», poner aquí la misma URL que apiWeb.
  // Para probar sin tocar esto: añadir ?script=<URL …/exec> a la dirección de la web.
  diagnosticoScript: 'https://script.google.com/macros/s/AKfycbxU1TfGjob_7YWdADHcXWi0UWn-Mr4h4NYSBE8QPW9oInfJn11AS0OvWwl-B6www20/exec',
  // Mostrar los precios "desde" en la sección de paquetes
  mostrarPrecios: false,
}

export type Lang = 'es' | 'en'

const es = {
  // ── Marca ─────────────────────────────────────────────────────────
  name: 'Almanac',
  title: 'Webs y sistemas para negocios',
  heroHeadline: 'Tu negocio, bien posicionado.',
  heroSubtitle:
    'Hacemos webs que atraen clientes, sistemas que trabajan solos (reservas, presupuestos, pagos, clientes) y te ponemos primero en Google. Tú atiendes el negocio; el sistema hace el resto.',
  heroCta: 'Diagnóstico gratis de 20 min',
  heroCta2: 'Ver nuestro trabajo',

  email: config.email,
  whatsapp: config.whatsappVisible,
  whatsappTexto: 'Hola, vengo de la web de Almanac y quiero saber más sobre sus servicios',

  // ── Sobre Almanac ─────────────────────────────────────────────────
  aboutText: [
    'Almanac es un estudio de tecnología para negocios. No entregamos "páginas bonitas" ni "sistemas por construir": entregamos herramientas con un propósito de negocio. Webs que posicionan y atraen clientes, sistemas que dan control real sobre las operaciones y automatizaciones que ahorran horas de trabajo.',
    'Trabajamos de cerca con cada cliente: entendemos su negocio antes de escribir una sola línea de código y entregamos soluciones rápidas, sólidas y pensadas para crecer con él. Nuestro trabajo se mide en resultados.',
    'Detrás de Almanac está Fabio Turiño Rodríguez, ingeniero de software especializado en desarrollo web y sistemas de gestión, con proyectos entregados para empresas de distintos países. Cada proyecto refleja un compromiso directo con la calidad y el resultado.',
  ],
  aboutPhotos: [
    { src: '/sobre/intro-almanac.webp', video: '/sobre/intro-almanac.mp4', alt: 'Presentación de Almanac: web, clientes, Google, WhatsApp, reservas y pagos se conectan en el logo de Almanac' },
  ],

  // ── Servicios ─────────────────────────────────────────────────────
  services: [
    {
      icon: '⬡',
      title: 'Webs que venden',
      description:
        'Sitios rápidos, modernos y pensados para convertir visitas en clientes: reservas, presupuestos o pedidos desde el móvil.',
    },
    {
      icon: '◈',
      title: 'Sistemas de gestión a medida',
      description:
        'Reservas, clientes, presupuestos, inventario, cobros y reportes en un solo panel, hecho para tu forma de trabajar.',
    },
    {
      icon: '◎',
      title: 'Primero en Google',
      description:
        'Posicionamiento SEO y Google Maps para que te encuentren cuando te buscan. Resultados medibles.',
    },
    {
      icon: '◇',
      title: 'Automatización',
      description:
        'Respuestas, recordatorios y avisos automáticos para que ningún cliente se quede esperando.',
    },
  ],

  // ── Paquetes ─────────────────────────────────────────────────────
  packages: [
    {
      name: 'Web que vende',
      price: 'Desde $1.500',
      period: 'pago único',
      description: 'Para negocios que necesitan una web profesional que atraiga clientes.',
      items: [
        'Diseño a medida, rápido y pensado para móvil',
        'Botón de WhatsApp, formulario y llamada',
        'SEO básico y ficha de Google Maps',
        'Dominio, hosting y correo configurados',
        '30 días de soporte',
      ],
      featured: false,
    },
    {
      name: 'Web + Sistema',
      price: 'Desde $3.500',
      period: 'pago único',
      description: 'Para negocios que quieren que la web trabaje sola: reservas, presupuestos y clientes.',
      items: [
        'Todo lo de "Web que vende"',
        'Sistema de reservas, citas o presupuestos',
        'Panel con clientes, agenda y cobros',
        'Avisos automáticos por WhatsApp o correo',
        'Posicionamiento SEO en las búsquedas de tu zona',
      ],
      featured: true,
    },
    {
      name: 'Plataforma a medida',
      price: 'Desde $5.000',
      period: 'pago único',
      description: 'Para negocios con procesos propios: portales de clientes, pagos e integraciones.',
      items: [
        'Portal de clientes y panel de oficina',
        'Pagos en línea e integraciones',
        'Automatizaciones a medida',
        'Formación al equipo',
        'Soporte prioritario',
      ],
      featured: false,
    },
  ],
  maintenance: 'Todos los planes pueden incluir mantenimiento, seguridad y mejoras cada mes.',

  // ── Casos de estudio ──────────────────────────────────────────────
  caseStudies: [
    {
      id: 'case-01',
      tag: 'Desarrollo Web · SEO',
      title: 'Pacunato S.A.: de invisible a referente en su sector',
      problem:
        'Pacunato S.A., empresa de importación y exportación, no tenía ninguna presencia digital. Era invisible para cualquier cliente que buscara sus servicios en internet.',
      solution:
        'Construimos desde cero una presencia digital completa: un sitio web optimizado para conversión, una estrategia SEO integral, automatizaciones de correo y un recurso descargable para captar clientes potenciales.',
      metrics: [
        { prefix: '#', value: 1, suffix: '', label: 'En Google dentro de su sector, cuando llevábamos su SEO' },
        { value: 5, suffix: '', label: 'Palabras clave en primeras posiciones, en esa etapa' },
        { value: 95, suffix: '%', label: 'Rendimiento GTMetrix (calificación A)' },
        { display: '<1s', value: 0, suffix: '', label: 'Tiempo de carga' },
      ],
      testimonial:
        '"La página está excelente, de verdad que sí. Gracias por tu talento, eres todo un profesional. Está todo muy bien, estamos de acuerdo todos."',
      image: '/pacunato.png',
      images: ['/pacunato.png', '/proyectos/pacunato-servicios.webp', '/proyectos/pacunato-cotizacion.webp', '/proyectos/pacunato-nosotros.webp'],
      tags: ['HTML/CSS', 'SEO', 'Email Marketing'],
    },
    {
      id: 'case-02',
      tag: 'Software a medida',
      title: 'Cubanexuss: de una idea a una plataforma en producción',
      problem:
        'Plataforma de inversión con pasarelas de pago para una firma de consultoría financiera. Había que convertir la idea en un producto real, listo para recibir usuarios y cobrar.',
      solution:
        'Plataforma SaaS que conecta proyectos y negocios en Cuba con inversionistas y con la diáspora. Registro por perfiles (quien tiene un proyecto y quien quiere invertir), suscripciones, oportunidades de inversión, normativas clasificadas y paneles de administración y de consultores.',
      features: [
        'Registro por perfil de promotor o inversionista',
        'Acceso por suscripción',
        'Oportunidades y normativas organizadas',
        'Paneles de administración y de consultores',
        'El cliente tuvo el plan de todas las fases desde el primer día',
        'Revisión con el cliente cada dos semanas',
        'Abierta al público desde septiembre de 2026',
      ],
      metrics: [
        { value: 2, suffix: '', label: 'Fases con su propio contrato: diseño y desarrollo' },
        { value: 31, suffix: '', label: 'Normativas cubanas cargadas y clasificadas' },
        { value: 7, suffix: '', label: 'Planes de suscripción: 3 de promotor y 4 de inversionista' },
        { value: 3, suffix: '', label: 'Paneles de gestión' },
      ],
      link: 'https://cubanexuss.com',
      linkText: 'Ver cubanexuss.com',
      image: '/proyectos/cubanexuss-inicio.webp',
      images: ['/proyectos/cubanexuss-inicio.webp', '/proyectos/cubanexuss-inicio-sesion.webp'],
      tags: ['Plataforma SaaS', 'Suscripciones', 'Paneles de gestión'],
    },
  ] as CaseStudy[],

  // ── Proyectos ─────────────────────────────────────────────────────
  projects: [
    {
      title: 'Casa JAyFE',
      description:
        'Sitio web y sistema propio de gestión de reservas para un negocio de alquiler turístico.',
      image: '/casa-jayfe.png',
      images: ['/casa-jayfe.png', '/proyectos/casa-jayfe-reservas.webp', '/proyectos/casa-jayfe-panel.webp', '/proyectos/casa-jayfe-calendario.webp'],
      tags: ['Web', 'Sistema de reservas'],
      href: null,
    },
    {
      title: 'Menú digital',
      description:
        'Menú digital interactivo para restaurante, accesible desde el móvil del comensal.',
      image: '/proyectos/poseidon-tarjeta.webp',
      tags: ['Web', 'Restaurante'],
      href: null,
    },
    {
      title: 'Aldaba',
      description:
        'Sitio web con sistema de gestión de contenidos para una empresa local.',
      image: '/aldaba.png',
      tags: ['Web', 'Gestión'],
      href: null,
    },
  ] as Project[],

  // ── Textos de la interfaz ────────────────────────────────────────
  ui: {
    nav: { about: 'Nosotros', cases: 'Casos', projects: 'Proyectos', services: 'Servicios', packages: 'Paquetes', audit: 'Diagnóstico gratis', contact: 'Contacto' },
    talk: 'Hablemos',
    menu: 'Menú',
    close: 'Cerrar',
    aboutKicker: 'Sobre Almanac',
    aboutTitle: 'Tecnología con propósito.',
    aboutTitle2: 'Resultados medibles.',
    casesKicker: 'Casos de estudio',
    casesTitle: 'Resultados reales.',
    casesTitle2: 'No promesas.',
    challenge: 'El reto',
    solution: 'La solución',
    difference: 'Lo que lo hace diferente',
    soon: 'Próximamente',
    seeProject: 'Ver proyecto',
    projectsKicker: 'Proyectos',
    projectsTitle: 'Más trabajo destacado',
    productosTitulo: 'Nuestros productos',
    productosSub: 'Sistemas de gestión listos para usar, hechos por Almanac.',
    productosBoton: 'Quiero ver este sistema en detalle',
    servicesKicker: 'Servicios',
    servicesTitle: 'Qué hacemos',
    servicesIntro:
      'Trabajamos con negocios que quieren resultados concretos: más clientes, menos trabajo manual y más ventas. Cada proyecto empieza entendiendo tu negocio, no el código.',
    packagesKicker: 'Paquetes',
    packagesTitle: 'Elige cómo empezar.',
    packagesTitle2: 'Presupuesto a tu medida, sin sorpresas.',
    packagesCta: 'Pedir presupuesto',
    packagesPopular: 'El más pedido',
    // ── Diagnóstico gratis de 20 minutos (sección #audit) ──────────
    diag: {
      kicker: 'Diagnóstico gratis · 20 min',
      title: 'Te digo en 20 minutos por qué tu negocio',
      title2: 'pierde clientes en internet.',
      text: 'Gratis, por videollamada y con tu web o tu Instagram en pantalla. Eliges la hora ahora mismo, sin esperar a que te llamen.',
      points: [
        'Los 3 a 5 fallos que hoy te cuestan clientes, en tu web, en Google o en tu Instagram.',
        'Qué arreglar primero, en orden, para que se note en las próximas semanas.',
        'Una demo de cómo se vería tu negocio: tu web o el sistema para tus citas y cobros.',
      ],
      fabio: 'El equipo de Almanac',
      fabioRol: 'Te atiende una persona del equipo, no un bot.',
      demosTitulo: 'Así trabajamos',
      demoEjemplo: 'negocio de ejemplo',
      demos: [
        { nombre: 'Clínica Aurora', texto: 'Clínica: web, citas en línea, panel y asistente', href: 'https://almanac-solutions.tech/demos/clinica-aurora/', img: '/diagnostico/demo-clinica.webp' },
        { nombre: 'Navaja Barber Club', texto: 'Barbería: reservas por silla, tarjeta de sellos y panel', href: 'https://almanac-solutions.tech/demos/barberia-navaja/', img: '/diagnostico/demo-barberia.webp' },
      ],
      pasos: ['Tus datos', 'Tu hora', 'Listo'],
      t1: 'Reserva tu diagnóstico',
      n1: '1 minuto. Con esto preparo tu diagnóstico antes de la llamada.',
      nombre: 'Tu nombre',
      whatsapp: 'WhatsApp',
      prefijo: 'Prefijo',
      correo: 'Correo',
      correoNota: '(opcional, para enviarte la confirmación)',
      negocio: 'Nombre del negocio',
      ciudad: 'Ciudad',
      qWeb: '¿Tu negocio tiene página web?',
      oWeb: [['si', 'Sí'], ['no_redes', 'No, solo redes'], ['nada', 'No tengo nada todavía']],
      enlaceWeb: 'Enlace de tu web',
      instagram: 'Tu Instagram',
      qGestion: '¿Cómo llevas hoy tus clientes, citas y cobros?',
      oGestion: [['libreta', 'Libreta o WhatsApp'], ['excel', 'Excel'], ['sistema', 'Ya uso un sistema']],
      sistemaCual: '¿Cuál?',
      qPrioridad: '¿Qué quieres resolver primero?',
      oPrioridad: [['google', 'Que me encuentren más clientes en Google'], ['web', 'Tener una web profesional'], ['sistema', 'Organizar citas, pagos y clientes'], ['marca', 'Mejorar mi imagen de marca']],
      preocupa: '¿Algo que te preocupe?',
      opcional: '(opcional)',
      verHoras: 'Ver horas libres',
      legal: 'Solo usamos tus datos para preparar y confirmar tu diagnóstico. Nada de mensajes automáticos.',
      t2: 'Elige tu hora',
      n2: '20 minutos por videollamada (Google Meet).',
      t3: '¡Listo',
      n3: 'Te espero en la videollamada. Ten a mano tu web o tu Instagram.',
      enlaceMeet: 'Enlace de la videollamada',
      anadir: 'Añadir a mi calendario',
      ics: 'Archivo .ics',
      avisarWa: 'Avisar a Almanac por WhatsApp',
      legal3: 'Si dejaste tu correo, te llega también la invitación de Google.',
      escribeWa: 'Escríbeme por WhatsApp',
      volver: 'Cambiar mis datos',
      sim: 'Vista previa en modo simulación: no se guarda nada ni se crea ninguna cita.',
      falta: 'Revisa los campos marcados.',
      tel: 'Escribe tu WhatsApp con el prefijo del país.',
      correoMal: 'Revisa el correo.',
      elige: 'Elige una opción en cada pregunta.',
      red: 'No pudimos conectar. Prueba otra vez o escríbenos por WhatsApp.',
      cargando: 'Buscando horas libres…',
      sinHoras: 'Ahora mismo no quedan horas libres. Escríbenos por WhatsApp y te damos una.',
      zona: 'Horas en tu zona ({z}). Entre paréntesis, la hora de Cuba.',
      confirmar: 'Confirmar: {d} a las {h}',
      elegirHora: 'Elige una hora',
      agendando: 'Agendando…',
      enviando: 'Un momento…',
      ocupado: 'Esa hora se acaba de ocupar. Te enseñamos las que quedan.',
      cuando: '{d} a las {h}',
      enCuba: 'En Cuba: {d}, {h}',
      horaCuba: 'hora de Cuba',
      waTexto: 'Hola, agendé mi diagnóstico con Almanac para el {d} a las {h}',
      calTitulo: 'Diagnóstico gratis con Almanac',
      calDesc: 'Diagnóstico de 20 minutos. Ten a mano tu web o tu Instagram.',
      ejemploMeet: 'meet.google.com/… (en la simulación no se crea el enlace)',
      hoy: 'Hoy',
      manana: 'Mañana',
      locale: 'es-ES',
    },
    // ── Botón flotante ──────────────────────────────────────────────
    chat: {
      abrir: 'Hablar con Almanac',
      hola: '¡Hola! Somos Almanac. ¿Qué prefieres?',
      d: 'Diagnóstico gratis de 20 min',
      dSub: 'Eliges la hora ahora',
      w: 'Escribirme por WhatsApp',
      wSub: 'Te respondo en menos de 1 hora',
      waTexto: 'Hola, tengo una pregunta sobre la web de mi negocio.',
      cerrar: 'Cerrar',
    },
    contactDiag: 'Diagnóstico gratis de 20 min',
    contactKicker: 'Contacto',
    contactTitle: '¿Tienes un proyecto',
    contactTitle2: 'en mente?',
    contactText: 'Cuéntanos qué necesita tu negocio. Respondemos rápido y sin compromiso.',
    modalTitle: '¿Cómo prefieres contactarnos?',
    modalText: 'Respondemos rápido y sin compromiso.',
    emailSubject: 'Web de Almanac',
    videollamada: 'Agendar videollamada',
    videollamadaTexto: 'Elige día y hora, sin compromiso.',
    videollamadaTema: '',
  },
}

export type SiteData = typeof es

const en: SiteData = {
  name: 'Almanac',
  title: 'Websites and systems for businesses',
  heroHeadline: 'Your business, ranking at the top.',
  heroSubtitle:
    'We build websites that bring in customers, systems that run on their own (bookings, quotes, payments, clients) and we get you to the top of Google. You run the business; the system does the rest.',
  heroCta: 'Free 20-minute diagnosis',
  heroCta2: 'See our work',

  email: config.email,
  whatsapp: config.whatsappVisible,
  whatsappTexto: "Hi, I found Almanac's website and I'd like to know more about your services",

  aboutText: [
    'Almanac is a technology studio for businesses. We don’t deliver "pretty pages" or "systems to be built": we deliver tools with a business purpose. Websites that rank and attract customers, systems that give real control over operations, and automations that save hours of work.',
    'We work closely with every client: we understand the business before writing a single line of code, and we deliver fast, solid solutions built to grow with it. Our work is measured in results.',
    'Behind Almanac is Fabio Turiño Rodríguez, a software engineer specialized in web development and management systems, with projects delivered for companies in several countries. Every project reflects a direct commitment to quality and results.',
  ],
  aboutPhotos: [
    { src: '/sobre/intro-almanac.webp', video: '/sobre/intro-almanac.mp4', alt: 'Almanac intro: website, customers, Google, WhatsApp, bookings and payments connect into the Almanac logo' },
  ],

  services: [
    { icon: '⬡', title: 'Websites that sell', description: 'Fast, modern sites built to turn visitors into customers: bookings, quotes or orders right from their phone.' },
    { icon: '◈', title: 'Custom management systems', description: 'Bookings, clients, quotes, inventory, payments and reports in one dashboard, built around the way you work.' },
    { icon: '◎', title: 'Top of Google', description: 'SEO and Google Maps so customers find you when they search. Measurable results.' },
    { icon: '◇', title: 'Automation', description: 'Automatic replies, reminders and alerts so no customer is ever left waiting.' },
  ],

  packages: [
    {
      name: 'Website that sells',
      price: 'From $1,500',
      period: 'one-time',
      description: 'For businesses that need a professional website that brings in customers.',
      items: ['Custom, fast, mobile-first design', 'WhatsApp button, form and click-to-call', 'Basic SEO and Google Maps profile', 'Domain, hosting and email set up', '30 days of support'],
      featured: false,
    },
    {
      name: 'Website + System',
      price: 'From $3,500',
      period: 'one-time',
      description: 'For businesses that want the website to work on its own: bookings, quotes and clients.',
      items: ['Everything in "Website that sells"', 'Booking, appointment or quote system', 'Dashboard with clients, calendar and payments', 'Automatic WhatsApp or email alerts', 'Local SEO for searches in your area'],
      featured: true,
    },
    {
      name: 'Custom platform',
      price: 'From $5,000',
      period: 'one-time',
      description: 'For businesses with their own processes: client portals, payments and integrations.',
      items: ['Client portal and back-office dashboard', 'Online payments and integrations', 'Custom automations', 'Team training', 'Priority support'],
      featured: false,
    },
  ],
  maintenance: 'Every plan can include monthly maintenance, security and improvements.',

  caseStudies: [
    {
      ...es.caseStudies[0],
      tag: 'Web Development · SEO',
      title: 'Pacunato S.A.: from invisible to a leader in its industry',
      problem: 'Pacunato S.A., an import and export company, had no digital presence at all. It was invisible to anyone searching for its services online.',
      solution: 'We built a complete digital presence from scratch: a conversion-focused website, a full SEO strategy, email automations and a downloadable lead magnet.',
      metrics: [
        { prefix: '#', value: 1, suffix: '', label: 'On Google within its sector, while we ran its SEO' },
        { value: 5, suffix: '', label: 'Keywords in top positions, during that period' },
        { value: 95, suffix: '%', label: 'GTMetrix performance (grade A)' },
        { display: '<1s', value: 0, suffix: '', label: 'Load time' },
      ],
      testimonial: '"The website is excellent, it truly is. Thank you for your talent, you are a true professional. Everything is great, we all agree."',
    },
    {
      ...es.caseStudies[1],
      tag: 'Custom software',
      title: 'Cubanexuss: from an idea to a platform in production',
      problem: 'An investment platform with payment gateways for a financial consulting firm. The idea had to become a real product, ready to take users and payments.',
      solution: 'A SaaS platform that connects projects and businesses in Cuba with investors and the diaspora. Sign-up by profile (project owners and investors), subscriptions, investment opportunities, classified regulations, and admin and consultant dashboards.',
      features: [
        'Sign-up as project owner or investor',
        'Subscription access',
        'Organized opportunities and regulations',
        'Admin and consultant dashboards',
        'The client had the plan for every phase from day one',
        'Review with the client every two weeks',
        'Open to the public since September 2026',
      ],
      metrics: [
        { value: 2, suffix: '', label: 'Phases, each with its own contract: design and development' },
        { value: 31, suffix: '', label: 'Cuban regulations loaded and classified' },
        { value: 7, suffix: '', label: 'Subscription plans: 3 for project owners, 4 for investors' },
        { value: 3, suffix: '', label: 'Management dashboards' },
      ],
      linkText: 'Visit cubanexuss.com',
      tags: ['SaaS platform', 'Subscriptions', 'Dashboards'],
    },
  ],

  projects: [
    { ...es.projects[0], description: 'Website and custom booking management system for a vacation rental business.', tags: ['Web', 'Booking system'] },
    { ...es.projects[1], title: 'Digital menu', description: 'Interactive digital menu for a restaurant, available on the diner’s phone.', tags: ['Web', 'Restaurant'] },
    { ...es.projects[2], description: 'Website with a content management system for a local company.', tags: ['Web', 'CMS'] },
  ],

  ui: {
    nav: { about: 'About', cases: 'Case studies', projects: 'Projects', services: 'Services', packages: 'Pricing', audit: 'Free diagnosis', contact: 'Contact' },
    talk: "Let's talk",
    menu: 'Menu',
    close: 'Close',
    aboutKicker: 'About Almanac',
    aboutTitle: 'Technology with purpose.',
    aboutTitle2: 'Measurable results.',
    casesKicker: 'Case studies',
    casesTitle: 'Real results.',
    casesTitle2: 'Not promises.',
    challenge: 'The challenge',
    solution: 'The solution',
    difference: 'What makes it different',
    soon: 'Coming soon',
    seeProject: 'See project',
    projectsKicker: 'Projects',
    projectsTitle: 'More featured work',
    productosTitulo: 'Our products',
    productosSub: 'Ready-to-use management systems, built by Almanac.',
    productosBoton: 'I want to see this system in detail',
    servicesKicker: 'Services',
    servicesTitle: 'What we do',
    servicesIntro:
      'We work with businesses that want concrete results: more customers, less manual work and more sales. Every project starts by understanding your business, not the code.',
    packagesKicker: 'Pricing',
    packagesTitle: 'Choose how to start.',
    packagesTitle2: 'A quote tailored to you, no surprises.',
    packagesCta: 'Get a quote',
    packagesPopular: 'Most popular',
    // ── Free 20-minute diagnosis (section #audit) ──────────────────
    diag: {
      kicker: 'Free diagnosis · 20 min',
      title: 'In 20 minutes I’ll show you why your business',
      title2: 'is losing customers online.',
      text: 'Free, on a video call, with your website or Instagram on screen. Pick your time right now, no waiting for a call back.',
      points: [
        'The 3 to 5 mistakes costing you customers today, on your website, on Google or on Instagram.',
        'What to fix first, in order, so you notice it in the coming weeks.',
        'A demo of how your business could look: your website or the system for your bookings and payments.',
      ],
      fabio: 'The Almanac team',
      fabioRol: 'A real person from the team, not a bot.',
      demosTitulo: 'How we work',
      demoEjemplo: 'sample business',
      demos: [
        { nombre: 'Clínica Aurora', texto: 'Clinic: website, online booking, dashboard and assistant', href: 'https://almanac-solutions.tech/demos/clinica-aurora/', img: '/diagnostico/demo-clinica.webp' },
        { nombre: 'Navaja Barber Club', texto: 'Barbershop: booking by chair, loyalty card and dashboard', href: 'https://almanac-solutions.tech/demos/barberia-navaja/', img: '/diagnostico/demo-barberia.webp' },
      ],
      pasos: ['Your details', 'Your time', 'Done'],
      t1: 'Book your diagnosis',
      n1: '1 minute. This helps me prepare your diagnosis before the call.',
      nombre: 'Your name',
      whatsapp: 'WhatsApp',
      prefijo: 'Country code',
      correo: 'Email',
      correoNota: '(optional, to send you the confirmation)',
      negocio: 'Business name',
      ciudad: 'City',
      qWeb: 'Does your business have a website?',
      oWeb: [['si', 'Yes'], ['no_redes', 'No, only social media'], ['nada', 'Nothing yet']],
      enlaceWeb: 'Your website link',
      instagram: 'Your Instagram',
      qGestion: 'How do you manage clients, bookings and payments today?',
      oGestion: [['libreta', 'Notebook or WhatsApp'], ['excel', 'Excel'], ['sistema', 'I already use a system']],
      sistemaCual: 'Which one?',
      qPrioridad: 'What do you want to solve first?',
      oPrioridad: [['google', 'Get found by more customers on Google'], ['web', 'Have a professional website'], ['sistema', 'Organize bookings, payments and clients'], ['marca', 'Improve my brand image']],
      preocupa: 'Anything worrying you?',
      opcional: '(optional)',
      verHoras: 'See open times',
      legal: 'We only use your details to prepare and confirm your diagnosis. No automated messages.',
      t2: 'Pick your time',
      n2: '20 minutes on a video call (Google Meet).',
      t3: 'All set',
      n3: 'See you on the call. Have your website or Instagram at hand.',
      enlaceMeet: 'Video call link',
      anadir: 'Add to my calendar',
      ics: '.ics file',
      avisarWa: 'Let Almanac know on WhatsApp',
      legal3: 'If you left your email, you’ll also get the Google invite.',
      escribeWa: 'Message me on WhatsApp',
      volver: 'Change my details',
      sim: 'Preview in simulation mode: nothing is saved and no meeting is created.',
      falta: 'Please check the highlighted fields.',
      tel: 'Enter your WhatsApp number with the country code.',
      correoMal: 'Please check your email.',
      elige: 'Pick one option in each question.',
      red: 'We couldn’t connect. Try again or message us on WhatsApp.',
      cargando: 'Looking for open times…',
      sinHoras: 'No open times right now. Message us on WhatsApp and we’ll find one.',
      zona: 'Times in your time zone ({z}). In brackets, Cuba time.',
      confirmar: 'Confirm: {d} at {h}',
      elegirHora: 'Pick a time',
      agendando: 'Booking…',
      enviando: 'One moment…',
      ocupado: 'That time was just taken. Here are the ones left.',
      cuando: '{d} at {h}',
      enCuba: 'In Cuba: {d}, {h}',
      horaCuba: 'Cuba time',
      waTexto: 'Hi, I booked my diagnosis with Almanac for {d} at {h}',
      calTitulo: 'Free diagnosis with Almanac',
      calDesc: '20-minute diagnosis. Have your website or Instagram at hand.',
      ejemploMeet: 'meet.google.com/… (no link is created in simulation)',
      hoy: 'Today',
      manana: 'Tomorrow',
      locale: 'en-US',
    },
    // ── Floating button ─────────────────────────────────────────────
    chat: {
      abrir: 'Talk to Almanac',
      hola: 'Hi! We’re Almanac. What would you prefer?',
      d: 'Free 20-minute diagnosis',
      dSub: 'Pick a time now',
      w: 'Message me on WhatsApp',
      wSub: 'I reply within the hour',
      waTexto: 'Hi, I have a question about my business website.',
      cerrar: 'Close',
    },
    contactDiag: 'Free 20-minute diagnosis',
    contactKicker: 'Contact',
    contactTitle: 'Have a project',
    contactTitle2: 'in mind?',
    contactText: 'Tell us what your business needs. We reply fast, no strings attached.',
    modalTitle: 'How would you like to reach us?',
    modalText: 'We reply fast, no strings attached.',
    emailSubject: 'Almanac website',
    videollamada: 'Book a video call',
    videollamadaTexto: 'Pick a day and a time, no strings attached.',
    videollamadaTema: '',
  },
}

export const contenido: Record<Lang, SiteData> = { es, en }

/** Compatibilidad: el contenido en español por defecto. */
export const siteData = es

export const whatsappHref = (texto: string) =>
  `https://wa.me/${config.whatsappNumero}?text=${encodeURIComponent(texto)}`

// ── Types ──────────────────────────────────────────────────────────────
export interface Metric {
  prefix?: string
  value: number
  suffix: string
  label: string
  display?: string
}

export interface CaseStudy {
  id: string
  tag: string
  title: string
  problem: string
  solution: string
  metrics?: Metric[]
  features?: string[]
  differentiator?: string
  testimonial?: string
  link?: string
  linkText?: string
  image: string
  images?: string[]
  tags: readonly string[]
}

export interface Project {
  title: string
  description: string
  image: string
  images?: string[]
  tags: string[]
  href: string | null
  badge?: string
}
