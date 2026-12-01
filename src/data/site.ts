// ─────────────────────────────────────────────────────────────
// Todo el contenido del sitio vive aquí. Edita este archivo
// para cambiar textos, servicios, noticias o clientes.
// ─────────────────────────────────────────────────────────────

export const site = {
  nombre: 'JSM Consultores',
  lema: 'Tu Partner Empresarial',
  descripcion: 'Impulsando el cambio, generando valor. Servicios contables, tributarios, financieros y legales para empresas en Chile desde 2007.',
  // Cuando copies el logo a /public/img/logo-jsm.svg, cambia esto a '/img/logo-jsm.svg'
  logo: '/img/logo-jsm.png' as string,
  logoBlanco: '' as string, // versión blanca para el footer (opcional)
  contacto: {
    email: 'contacto@jsmconsultores.cl',
    telefono: '+56 9 7218 4574',
    telefonoHref: '+56972184574',
    direccion: 'Av. Los Leones 0133, Providencia, Santiago',
    horario: 'Lunes a viernes, 09:00 – 18:00',
    mapa: 'https://www.google.com/maps?q=Av.+Los+Leones+0133,+Providencia&output=embed',
  },
  redes: {
    linkedin: 'https://www.linkedin.com/company/jsmconsultores/',
    instagram: 'https://www.instagram.com/jsm.consultores/',
    facebook: 'https://www.facebook.com/people/Jsm-Consultores/pfbid0242ccuHGV6GSaaieLKdre5bSicHxJkVfJVDjGnPYPioaQ7idbwKdGUaFswmazfDwgl/',
  },
  // Endpoint de Formspree (https://formspree.io) u otro servicio. Si queda vacío, el formulario abre el correo.
  formEndpoint: '',
};

export type Servicio = {
  slug: string;
  titulo: string;
  corto: string;
  intro: string;
  items?: string[];
  grupos?: { titulo: string; items: string[] }[];
};

export const servicios: Servicio[] = [
  {
    slug: 'gestion-contable',
    titulo: 'Servicios y Gestión Contable',
    corto: 'Brindamos soluciones contables alineadas con la normativa chilena y estándares internacionales.',
    intro: 'Llevamos la contabilidad de su empresa con rigor y oportunidad, para que cuente con información financiera confiable y cumpla con la normativa chilena y los estándares internacionales.',
    items: [
      'Registro contable y mantenimiento de libros',
      'Elaboración de estados financieros',
      'Análisis contable y conciliaciones bancarias',
      'Optimización de procesos contables',
    ],
  },
  {
    slug: 'remuneraciones-rrhh',
    titulo: 'Remuneraciones y Recursos Humanos',
    corto: 'Nos encargamos de la administración eficiente de la nómina y el talento humano, asegurando el cumplimiento legal.',
    intro: 'Administramos remuneraciones y procesos de personas de forma eficiente, asegurando el cumplimiento laboral y previsional en cada período.',
    items: [
      'Procesamiento integral de remuneraciones, bonos y beneficios',
      'Cumplimiento laboral y previsional: cotizaciones y retenciones',
      'Diseño de paquetes de compensaciones y beneficios',
      'Auditoría y optimización de costos laborales',
      'Asesoría en legislación laboral y contratos',
      'Atracción, retención de talento y desarrollo organizacional',
    ],
  },
  {
    slug: 'asesoria-tributaria',
    titulo: 'Asesoría Tributaria y Cumplimiento Fiscal',
    corto: 'Optimizamos la carga tributaria de su empresa mediante estrategias personalizadas y alineadas con la normativa vigente.',
    intro: 'Diseñamos estrategias tributarias personalizadas que optimizan la carga fiscal de su empresa, siempre dentro de la normativa vigente.',
    items: [
      'Cumplimiento tributario integral',
      'Planificación tributaria estratégica',
      'Defensa y resolución de controversias tributarias',
      'Auditoría y diagnóstico tributario',
      'Cumplimiento multinacional (BEPS, precios de transferencia)',
      'Asesoría en impuestos corporativos y específicos (IVA, contribuciones, renta presunta, regímenes especiales)',
    ],
  },
  {
    slug: 'asesoria-financiera',
    titulo: 'Asesoría Financiera, Gestión de Riesgos & Inversiones',
    corto: 'Apoyamos decisiones estratégicas para maximizar la rentabilidad y optimizar el flujo de caja de su empresa.',
    intro: 'Acompañamos a la administración en decisiones financieras clave: estructura de capital, eficiencia operacional, gestión de riesgos e inversiones.',
    grupos: [
      {
        titulo: 'Finanzas corporativas & optimización de capital',
        items: ['Modelos de valorización financiera', 'Asesoría en M&A con due diligence financiero', 'Optimización de estructura de capital (deuda vs. patrimonio)', 'Estrategias de financiamiento de bajo costo'],
      },
      {
        titulo: 'Optimización financiera & KPI management',
        items: ['Diagnóstico financiero integral', 'Eficiencia operacional y mejora de márgenes', 'Dashboards de KPIs para la toma de decisiones'],
      },
      {
        titulo: 'Gestión de riesgos & estrategia financiera',
        items: ['Identificación de riesgos de tipo de cambio, tasas y commodities', 'Implementación de estrategias de cobertura', 'Simulación de escenarios y stress testing'],
      },
      {
        titulo: 'Estructuración de portafolios & gestión de inversiones',
        items: ['Construcción cuantitativa de portafolios', 'Optimización de estrategias de inversión ajustadas por riesgo', 'Análisis de flujo de caja libre y EPS para valorización'],
      },
    ],
  },
  {
    slug: 'asesoria-legal',
    titulo: 'Asesoría Legal y Cumplimiento Normativo',
    corto: 'Ofrecemos soluciones legales integrales que dan seguridad a su empresa y aseguran el cumplimiento normativo.',
    intro: 'Entregamos soluciones legales integrales para que su empresa opere con seguridad jurídica y cumpla con la regulación que le aplica.',
    items: [
      'Cumplimiento normativo y regulatorio',
      'Gobierno corporativo y estructuras societarias',
      'Contratos comerciales y laborales',
      'Defensa y representación legal',
      'Prevención de riesgos legales y auditoría de cumplimiento',
      'Protección de datos y ciberseguridad',
    ],
  },
];

// Actualidad tributaria: actualizar a mano (o automatizar más adelante)
export const noticias = [
  { tipo: 'Noticia', fecha: '2026-11-26', titulo: 'Director del SII expone en reunión anual del FTA, la organización tributaria más relevante del mundo', url: 'https://www.sii.cl/noticias/2026/261126noti01aav.htm' },
  { tipo: 'Noticia', fecha: '2026-11-25', titulo: 'SII actualizó instrucciones en materia de avenimiento y conciliación', url: 'https://www.sii.cl/noticias/2026/251126noti01aav.htm' },
  { tipo: 'Normativa', fecha: '2026-11-24', titulo: 'SII inicia ciclo de reuniones para apoyar implementación de nueva normativa sobre traslado de bienes, que rige desde el 1 de mayo de 2027', url: 'https://www.sii.cl/noticias/2026/241126noti02aav.htm' },
  { tipo: 'Resolución', fecha: '2026-11-24', titulo: 'Resolución N° 165 del 24-11-2026', url: 'https://www.sii.cl/normativa_legislacion/resoluciones/2026/reso165.pdf' },
  { tipo: 'Resolución', fecha: '2026-11-24', titulo: 'Resolución N° 164 del 24-11-2026', url: 'https://www.sii.cl/normativa_legislacion/resoluciones/2026/reso164.pdf' },
];

// logo: ruta en /public (p. ej. '/img/clientes/intek.png'). Sin logo se muestra el nombre.
export const clientes: { nombre: string; logo?: string; invertir?: boolean; silueta?: boolean }[] = [
  { nombre: 'Gilbert Sport', logo: '/img/clientes/gilbert-sport.png' },
  { nombre: 'Diteq', logo: '/img/clientes/diteq.png' },
  { nombre: 'Intek', logo: '/img/clientes/intek.png' },
  { nombre: 'Le Due Torri', logo: '/img/clientes/le-due-torri.png', invertir: true },
  { nombre: 'SCapital Finance', logo: '/img/clientes/scapital-finance.png' },
  { nombre: 'Dumas', logo: '/img/clientes/dumas.png', silueta: true },
];
