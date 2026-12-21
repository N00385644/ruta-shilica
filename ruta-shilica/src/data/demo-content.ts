/**
 * SEMILLA DE DEMOSTRACIÓN · NO ES CONTENIDO VERIFICADO
 * ------------------------------------------------------------------
 * Este archivo alimenta la interfaz mientras no haya backend conectado.
 * Reglas que se respetan a propósito:
 *  - Ningún lugar está `verified` ni `published`.
 *  - Ninguna coordenada, horario, precio ni accesibilidad se inventa.
 *  - Las fechas de festividades quedan nulas hasta el calendario oficial.
 *  - Los nombres y categorías provienen del inventario del plan maestro.
 * Todo lo que aparezca en pantalla se marca como DEMO / sin verificar.
 */

import type {
  Business,
  Category,
  CuratedRoute,
  District,
  FaqEntry,
  Festivity,
  Place,
  SeasonalTheme,
} from '@/lib/types'

export const DEMO_NOTICE =
  'Contenido de demostración sin verificar. No planifiques un viaje con estos datos todavía.'

export const DISTRICTS: readonly District[] = [
  { slug: 'celendin', name: 'Celendín' },
  { slug: 'chumuch', name: 'Chumuch' },
  { slug: 'cortegana', name: 'Cortegana' },
  { slug: 'huasmin', name: 'Huasmín' },
  { slug: 'jorge-chavez', name: 'Jorge Chávez' },
  { slug: 'jose-galvez', name: 'José Gálvez' },
  { slug: 'la-libertad-de-pallan', name: 'La Libertad de Pallán' },
  { slug: 'miguel-iglesias', name: 'Miguel Iglesias' },
  { slug: 'oxamarca', name: 'Oxamarca' },
  { slug: 'sorochuco', name: 'Sorochuco' },
  { slug: 'sucre', name: 'Sucre' },
  { slug: 'utco', name: 'Utco' },
]

export const CATEGORIES: readonly Category[] = [
  { slug: 'patrimonio', name: 'Patrimonio', icon: 'Landmark' },
  { slug: 'naturaleza', name: 'Naturaleza', icon: 'Trees' },
  { slug: 'mirador', name: 'Mirador', icon: 'Mountain' },
  { slug: 'arqueologia', name: 'Arqueología', icon: 'Pyramid' },
  { slug: 'geologia', name: 'Geología', icon: 'Layers' },
  { slug: 'valle', name: 'Valle', icon: 'Waves' },
  { slug: 'cultura', name: 'Cultura', icon: 'Theater' },
  { slug: 'artesania', name: 'Artesanía', icon: 'Palmtree' },
  { slug: 'gastronomia', name: 'Gastronomía', icon: 'UtensilsCrossed' },
  { slug: 'paisaje', name: 'Paisaje rural', icon: 'Sun' },
]

const PENDING_BODY =
  'Ficha preliminar. La descripción ampliada, el acceso, los horarios y el costo deben verificarse en campo antes de publicarse. No se muestran coordenadas porque todavía no están confirmadas.'

const SOURCES = {
  destinoCajamarca: 'https://www.destinocajamarca.com/',
  congreso: 'https://www.congreso.gob.pe/',
  mincetur: 'https://www.mincetur.gob.pe/',
  commons: 'https://commons.wikimedia.org/wiki/Category:Celend%C3%ADn',
} as const

const CREDIT_CATATINE = {
  id: 'media-catatine-2018',
  author: 'Catatine (2018)',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  sourceUrl: SOURCES.commons,
  alt: 'Imagen documental de la iglesia matriz de Celendín, alojada en Wikimedia Commons.',
} as const

const CREDIT_FLECHAV = {
  id: 'media-flechav-1998',
  author: 'Flechav (1998)',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  sourceUrl: SOURCES.commons,
  alt: 'Imagen documental de la Plaza Mayor de Celendín, alojada en Wikimedia Commons.',
} as const

const CREDIT_E3097 = {
  id: 'media-e3097-2020',
  author: 'E3097 (2020)',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  sourceUrl: SOURCES.commons,
  alt: 'Imagen documental del mirador Cristo Redentor de Celendín, alojada en Wikimedia Commons.',
} as const

interface SeedPlace {
  slug: string
  title: string
  summary: string
  categorySlug: string
  districtSlug: string | null
  sourceUrl: string
  difficulty?: Place['difficulty']
  tags: string[]
  media?: Place['media']
  risks?: string
}

const SEED_PLACES: readonly SeedPlace[] = [
  {
    slug: 'plaza-mayor-iglesia-del-carmen',
    title: 'Plaza Mayor e iglesia Nuestra Señora del Carmen',
    summary:
      'Paseo urbano, fotografía e historia en el centro de Celendín. El conjunto es la referencia patrimonial de la ciudad.',
    categorySlug: 'patrimonio',
    districtSlug: 'celendin',
    sourceUrl: SOURCES.destinoCajamarca,
    difficulty: 'easy',
    tags: ['fotografía', 'historia', 'centro urbano'],
    media: [CREDIT_CATATINE, CREDIT_FLECHAV],
    risks: 'Horarios de visita al templo y normas de respeto durante celebraciones pendientes de confirmar.',
  },
  {
    slug: 'mirador-san-isidro-cristo-redentor',
    title: 'Mirador San Isidro / Cristo Redentor',
    summary: 'Vista panorámica de la ciudad y punto de fotografía al atardecer.',
    categorySlug: 'mirador',
    districtSlug: 'celendin',
    sourceUrl: SOURCES.destinoCajamarca,
    difficulty: 'easy',
    tags: ['mirador', 'fotografía', 'atardecer'],
    media: [CREDIT_E3097],
    risks: 'Iluminación y seguridad del acceso nocturno sin verificar.',
  },
  {
    slug: 'cerro-jelij',
    title: 'Cerro Jelij',
    summary: 'Caminata corta y vistas del valle. Ruta y pendientes por medir en campo.',
    categorySlug: 'mirador',
    districtSlug: null,
    sourceUrl: SOURCES.destinoCajamarca,
    difficulty: null,
    tags: ['caminata', 'vistas'],
    risks: 'Sendero, pendiente y puntos de descanso sin registrar.',
  },
  {
    slug: 'cascada-la-novia',
    title: 'Cascada La Novia',
    summary: 'Caída de agua en el distrito de Sucre. Senderismo y fotografía.',
    categorySlug: 'naturaleza',
    districtSlug: 'sucre',
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['cascada', 'senderismo'],
    risks: 'Caudal estacional, rocas resbaladizas y acceso sin evaluar.',
  },
  {
    slug: 'cascadas-langascocha',
    title: 'Cascadas Langascocha',
    summary: 'Conjunto de caídas de agua; caminata y paisaje de campiña.',
    categorySlug: 'naturaleza',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['cascada', 'campiña'],
    risks: 'Distancia real y condiciones del sendero sin verificar.',
  },
  {
    slug: 'valle-de-llanguat',
    title: 'Valle de Llanguat',
    summary:
      'Valle de la provincia. Naturaleza y termalismo únicamente donde la autoridad lo autorice.',
    categorySlug: 'valle',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['valle', 'termalismo'],
    risks: 'Uso de fuentes termales sujeto a autorización; no se promete baño.',
  },
  {
    slug: 'cataratas-el-cornelio',
    title: 'Cataratas El Cornelio',
    summary: 'Senderismo y fotografía en un entorno de cataratas.',
    categorySlug: 'naturaleza',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['catarata', 'senderismo'],
    risks: 'Acceso y permisos pendientes de confirmar con la comunidad.',
  },
  {
    slug: 'soldados-de-alto-huangashanga',
    title: 'Soldados de Alto Huangashanga',
    summary: 'Formaciones rocosas de interés geológico y lectura del paisaje.',
    categorySlug: 'geologia',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['geología', 'formaciones rocosas'],
    risks: 'Interpretación geológica pendiente de validación técnica.',
  },
  {
    slug: 'chullpas-de-chocta',
    title: 'Chullpas de Chocta',
    summary: 'Sitio arqueológico. Visita interpretativa únicamente si está autorizada.',
    categorySlug: 'arqueologia',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['arqueología', 'patrimonio'],
    risks: 'Sitio arqueológico: requiere autorización y guía; no se promueve el ingreso libre.',
  },
  {
    slug: 'cavernas-de-muyoc',
    title: 'Cavernas de Múyoc',
    summary: 'Exploración únicamente con guía y evaluación previa de seguridad.',
    categorySlug: 'naturaleza',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: 'difficult',
    tags: ['caverna', 'guía obligatorio'],
    risks: 'Riesgo alto: sin guía, equipo ni evaluación no debe intentarse la visita.',
  },
  {
    slug: 'guenias-punta',
    title: 'Güeññas Punta',
    summary: 'Interpretación patrimonial del entorno andino.',
    categorySlug: 'arqueologia',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['patrimonio', 'interpretación'],
    risks: 'Estado de conservación y acceso sin verificar.',
  },
  {
    slug: 'complejo-la-lechuga-la-fortaleza',
    title: 'Complejo La Lechuga / La Fortaleza',
    summary: 'Historia y visita autorizada al complejo.',
    categorySlug: 'arqueologia',
    districtSlug: null,
    sourceUrl: SOURCES.congreso,
    difficulty: null,
    tags: ['arqueología', 'historia'],
    risks: 'Permisos de visita y coordinación con autoridades pendientes.',
  },
]

export const PLACES: readonly Place[] = SEED_PLACES.map((seed, index) => ({
  id: `place-${String(index + 1).padStart(2, '0')}`,
  slug: seed.slug,
  title: seed.title,
  summary: seed.summary,
  body: `${seed.summary}\n\n${PENDING_BODY}`,
  districtSlug: seed.districtSlug,
  categorySlug: seed.categorySlug,
  verificationStatus: 'pending_review',
  publicationStatus: 'draft',
  reviewedAt: null,
  sourceUrl: seed.sourceUrl,
  accessStatus: 'unknown',
  difficulty: seed.difficulty ?? null,
  hours: null,
  contact: null,
  cost: null,
  risks: seed.risks ?? null,
  coordinates: null,
  media: seed.media ?? [],
  tags: seed.tags,
}))

export const CURATED_ROUTES: readonly CuratedRoute[] = [
  {
    id: 'route-01',
    slug: 'celendin-a-pie',
    title: 'Celendín a pie',
    mode: 'foot',
    summary: 'Plaza, iglesia, artesanía, gastronomía y miradores del casco urbano.',
    validation: 'Falta medir el trazado peatonal, la accesibilidad y los horarios reales.',
    placeSlugs: ['plaza-mayor-iglesia-del-carmen', 'mirador-san-isidro-cristo-redentor'],
    verifiedAt: null,
  },
  {
    id: 'route-02',
    slug: 'cascadas-y-campinas',
    title: 'Cascadas y campiñas',
    mode: 'car',
    summary: 'La Novia, Langascocha y El Cornelio como fichas independientes.',
    validation:
      'No se unen en un itinerario hasta comprobar distancias, accesos y permisos.',
    placeSlugs: [
      'cascada-la-novia',
      'cascadas-langascocha',
      'cataratas-el-cornelio',
    ],
    verifiedAt: null,
  },
  {
    id: 'route-03',
    slug: 'patrimonio-andino',
    title: 'Patrimonio andino',
    mode: 'car',
    summary: 'Chocta, Güeññas Punta y La Lechuga en una lectura patrimonial.',
    validation: 'Requiere coordinación con autoridades y guías locales.',
    placeSlugs: ['chullpas-de-chocta', 'guenias-punta', 'complejo-la-lechuga-la-fortaleza'],
    verifiedAt: null,
  },
  {
    id: 'route-04',
    slug: 'sabores-shilicos',
    title: 'Sabores shilicos',
    mode: 'foot',
    summary:
      'Chocolate, guanacos, quesillo, sopa de pan, chibchelocro, mote puspo y frito.',
    validation:
      'Verificar recetas, nombres, productores y derechos de las fotos antes de publicar.',
    placeSlugs: [],
    verifiedAt: null,
  },
]

export const FESTIVITIES: readonly Festivity[] = [
  {
    id: 'fest-01',
    slug: 'carnaval',
    title: 'Carnaval',
    themeId: 'carnaval',
    priority: 'high',
    startsAt: null,
    endsAt: null,
    description: 'Comparsas, actividades e historia. El programa debe confirmarse cada año.',
    dateNote: 'Fecha móvil: se confirma con el programa oficial del año.',
    programUrl: null,
    verified: false,
  },
  {
    id: 'fest-02',
    slug: 'semana-santa',
    title: 'Semana Santa',
    themeId: 'semana-santa',
    priority: 'normal',
    startsAt: null,
    endsAt: null,
    description: 'Procesiones y patrimonio religioso.',
    dateNote: 'Fecha variable según el calendario litúrgico.',
    programUrl: null,
    verified: false,
  },
  {
    id: 'fest-03',
    slug: 'corpus-christi',
    title: 'Corpus Christi',
    themeId: 'corpus-christi',
    priority: 'normal',
    startsAt: null,
    endsAt: null,
    description: 'Tradiciones locales; falta confirmar el programa y las fuentes.',
    dateNote: 'Programa por confirmar con la parroquia.',
    programUrl: null,
    verified: false,
  },
  {
    id: 'fest-04',
    slug: 'virgen-del-carmen',
    title: 'Virgen del Carmen',
    themeId: 'virgen-del-carmen',
    priority: 'exclusive',
    startsAt: null,
    endsAt: null,
    description: 'Fiesta patronal de la ciudad.',
    dateNote: 'Calendario oficial de cada año pendiente.',
    programUrl: null,
    verified: false,
  },
  {
    id: 'fest-05',
    slug: 'fiestas-patrias',
    title: 'Fiestas Patrias',
    themeId: 'fiestas-patrias',
    priority: 'low',
    startsAt: null,
    endsAt: null,
    description: 'Actividades cívicas y ferias.',
    dateNote: 'Fechas cívicas nacionales; actividades locales por confirmar.',
    programUrl: null,
    verified: false,
  },
  {
    id: 'fest-06',
    slug: 'navidad',
    title: 'Navidad',
    themeId: 'navidad',
    priority: 'normal',
    startsAt: null,
    endsAt: null,
    description: 'Pastorcillas, nacimientos y tradiciones familiares.',
    dateNote: 'Programa de pastorcillas por confirmar.',
    programUrl: null,
    verified: false,
  },
  {
    id: 'fest-07',
    slug: 'otras-fiestas-distritales',
    title: 'Otras fiestas distritales',
    themeId: 'clasico',
    priority: 'low',
    startsAt: null,
    endsAt: null,
    description: 'Candelaria, San Juan, Natividad y eventos verificados de los distritos.',
    dateNote: 'Cada distrito publica su propio calendario.',
    programUrl: null,
    verified: false,
  },
]

export const SEASONAL_THEMES: readonly SeasonalTheme[] = [
  {
    id: 'clasico',
    label: 'Clásico',
    description: '#174A80 · #79BCE2 · #F7F3E9',
    motion: 'Desplazamiento suave y aparición del contenido.',
  },
  {
    id: 'carnaval',
    label: 'Carnaval',
    description: '#185DA5 · #F2B632 · #C84057 · #329B8A',
    motion: 'Confeti breve solo al entrar; nunca bloquea la lectura.',
  },
  {
    id: 'semana-santa',
    label: 'Semana Santa',
    description: '#483653 · #957C9B · #F7F3E9',
    motion: 'Transiciones sobrias, sin partículas.',
  },
  {
    id: 'virgen-del-carmen',
    label: 'Virgen del Carmen',
    description: '#102C53 · #D6AD54 · #F7F3E9',
    motion: 'Destellos limitados y programa oficial.',
  },
  {
    id: 'corpus-christi',
    label: 'Corpus Christi',
    description: '#F7F3E9 · #3D6548 · #D6AD54',
    motion: 'Decoración discreta y fechas confirmadas.',
  },
  {
    id: 'fiestas-patrias',
    label: 'Fiestas Patrias',
    description: '#A52232 · #FFFFFF',
    motion: 'Bandera ilustrada con movimiento opcional.',
  },
  {
    id: 'navidad',
    label: 'Navidad',
    description: '#244A38 · #D6AD54 · #8D3830',
    motion: 'Luces cálidas y nacimientos; sin nieve genérica.',
  },
]

export const BUSINESSES: readonly Business[] = [
  {
    id: 'biz-01',
    slug: 'taller-de-paja-toquilla-demo',
    name: 'Taller de paja toquilla (demostración)',
    description:
      'Registro de ejemplo para probar el directorio comercial. No corresponde a un negocio real.',
    categorySlug: 'artesania',
    status: 'pending',
    address: null,
    hours: null,
    phone: null,
    verified: false,
  },
  {
    id: 'biz-02',
    slug: 'chocolateria-artesanal-demo',
    name: 'Chocolatería artesanal (demostración)',
    description:
      'Registro de ejemplo para probar el directorio comercial. No corresponde a un negocio real.',
    categorySlug: 'gastronomia',
    status: 'pending',
    address: null,
    hours: null,
    phone: null,
    verified: false,
  },
]

export const FAQ: readonly FaqEntry[] = [
  {
    id: 'faq-01',
    question: '¿Qué puedo visitar en Celendín?',
    answer:
      'El inventario preliminar incluye la Plaza Mayor y la iglesia del Carmen, miradores, cascadas y sitios arqueológicos. Ninguna ficha está verificada todavía, así que esta respuesta no sirve aún para planificar un viaje.',
    sourceUrl: SOURCES.destinoCajamarca,
    verified: false,
  },
  {
    id: 'faq-02',
    question: '¿Dónde puedo comprar paja toquilla?',
    answer:
      'La artesanía de paja toquilla da identidad a la provincia, pero los talleres concretos, sus horarios y sus precios están pendientes de verificación en campo. No se listan negocios sin confirmar.',
    sourceUrl: SOURCES.destinoCajamarca,
    verified: false,
  },
  {
    id: 'faq-03',
    question: '¿Cuándo es el Carnaval?',
    answer:
      'Es una fecha móvil y depende del programa oficial de cada año. La aplicación no publica fechas inventadas: cuando se confirme el calendario, aparecerá aquí con su fuente.',
    sourceUrl: null,
    verified: false,
  },
  {
    id: 'faq-04',
    question: '¿Cómo llego a la Cascada La Novia?',
    answer:
      'La cascada está en el distrito de Sucre, pero el acceso, la distancia real y el estado del sendero no están verificados. No se ofrece navegación automática hacia un tramo desconocido.',
    sourceUrl: SOURCES.congreso,
    verified: false,
  },
  {
    id: 'faq-05',
    question: '¿Qué platos son típicos?',
    answer:
      'El plan menciona chocolate, guanacos, quesillo, sopa de pan, chibchelocro, mote puspo y frito. Faltan recetas, productores y derechos de fotografía antes de publicar una guía gastronómica.',
    sourceUrl: null,
    verified: false,
  },
  {
    id: 'faq-06',
    question: '¿Hay dónde alojarse?',
    answer:
      'El directorio de alojamientos está vacío a propósito: no se listan negocios sin verificar su existencia, sus tarifas y sus condiciones.',
    sourceUrl: null,
    verified: false,
  },
  {
    id: 'faq-07',
    question: '¿Puedo visitar las cavernas de Múyoc?',
    answer:
      'Solo con guía y evaluación previa de seguridad. Es una zona de riesgo alto; la aplicación no promueve el ingreso libre ni ofrece un recorrido sin validar.',
    sourceUrl: SOURCES.congreso,
    verified: false,
  },
  {
    id: 'faq-08',
    question: '¿Puedo usar el mapa sin conexión?',
    answer:
      'Puedes guardar fichas y rutas para consultarlas sin red. El mapa completo y las teselas no se descargan sin permiso del proveedor, así que la app siempre ofrece una lista accesible como alternativa.',
    sourceUrl: null,
    verified: true,
  },
]
