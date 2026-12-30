/**
 * Catálogo de fotografía documental e ilustraciones editoriales.
 *
 * Regla del proyecto: una fotografía documental (`documental: true`) solo
 * ilustra el lugar que realmente muestra. Cuando no existe una fotografía
 * verificada de un sitio, tradición o negocio demo, puede mostrarse una
 * ilustración conceptual generada con IA (`kind: 'ia'`, `documental: false`)
 * claramente etiquetada como tal, junto a las referencias externas cuando
 * existan.
 *
 * Todas las imágenes están registradas en `docs/assets-licenses.md` y se
 * sirven localmente desde `public/images` para no depender de un CDN externo.
 */

export type MediaKind = 'documental' | 'usuario' | 'ia'

export interface Photo {
  readonly slug: string
  readonly src: string
  readonly thumbnail?: string
  readonly alt: string
  readonly caption: string
  readonly author: string
  readonly license: string
  readonly licenseUrl: string
  readonly sourceUrl: string
  readonly sourceLabel?: string
  readonly width: number
  readonly height: number
  /** `true` solo cuando la imagen muestra una fotografía real del sitio. */
  readonly documental: boolean
  readonly kind?: MediaKind
}

const WIKIMEDIA = 'https://commons.wikimedia.org/wiki/'

export const PHOTOS = {
  panoramica: {
    slug: 'panoramica',
    src: '/images/panoramica.jpg',
    alt: 'Vista panorámica de Celendín desde un mirador: la ciudad ocupa el valle entre montañas verdes.',
    caption: 'Celendín desde el mirador. La ciudad en el valle, entre montañas.',
    author: 'forte_j20',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADnpanoramica.jpg`,
    width: 500,
    height: 333,
    documental: true,
    kind: 'documental',
  },
  catedral: {
    slug: 'catedral',
    src: '/images/catedral.jpg',
    thumbnail: '/images/thumbs/catedral.webp',
    alt: 'Iglesia matriz de Celendín: fachada celeste con dos torres y cúpulas, frente a la Plaza Mayor.',
    caption: 'Iglesia matriz y Plaza Mayor, el corazón patrimonial de Celendín.',
    author: 'Mrdoctorwil',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: `${WIKIMEDIA}File:Catedral_celendin.jpg`,
    width: 1920,
    height: 1440,
    documental: true,
    kind: 'documental',
  },
  plazaIglesia: {
    slug: 'plaza-iglesia',
    src: '/images/plaza-iglesia.jpg',
    thumbnail: '/images/thumbs/plaza-iglesia.webp',
    alt: 'Vista frontal de la iglesia matriz de Celendín con sus dos cúpulas celestes y la fuente de la plaza.',
    caption: 'La iglesia del Carmen vista desde la plaza, entre palmeras y pinos.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADnPlaza4_Iglesia.JPG`,
    width: 1920,
    height: 2560,
    documental: true,
    kind: 'documental',
  },
  plazaUno: {
    slug: 'plaza-1',
    src: '/images/plaza-1.jpg',
    thumbnail: '/images/thumbs/plaza-1.webp',
    alt: 'Vecinos y estudiantes cruzan la Plaza Mayor de Celendín junto a carretillas de raspadillas.',
    caption: 'La plaza un día de mercado: raspadillas, bicicletas y vida cotidiana.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_Plaza1.JPG`,
    width: 1920,
    height: 1440,
    documental: true,
    kind: 'documental',
  },
  plazaDos: {
    slug: 'plaza-2',
    src: '/images/plaza-2.jpg',
    thumbnail: '/images/thumbs/plaza-2.webp',
    alt: 'Torre del reloj de la Plaza Mayor de Celendín, con la ciudad y el cerro al fondo.',
    caption: 'La torre del reloj y el cerro: el perfil reconocible de la ciudad.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_Plaza2.JPG`,
    width: 1920,
    height: 1440,
    documental: true,
    kind: 'documental',
  },
  plazaTres: {
    slug: 'plaza-3',
    src: '/images/plaza-3.jpg',
    thumbnail: '/images/thumbs/plaza-3.webp',
    alt: 'Iglesia de Celendín entre árboles y palmeras, vista desde la Plaza Mayor.',
    caption: 'La iglesia entre árboles, desde el otro extremo de la plaza.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_Plaza3.JPG`,
    width: 1920,
    height: 1440,
    documental: true,
    kind: 'documental',
  },
  calle: {
    slug: 'calle',
    src: '/images/calle.jpg',
    alt: 'Calle de Celendín con casas de teja, letreros comerciales y un mototaxi rosado.',
    caption: 'Una calle del centro: comercio, mototaxis y casas de teja.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_Calle.JPG`,
    width: 1920,
    height: 1440,
    documental: true,
    kind: 'documental',
  },
  casa: {
    slug: 'casa',
    src: '/images/casa.jpg',
    alt: 'Casa de dos pisos en Celendín con balcones de madera, techo de teja y una tienda en la planta baja.',
    caption: 'Balcones de madera y tienda de barrio: la arquitectura viva del centro.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_Casa.JPG`,
    width: 1920,
    height: 2560,
    documental: true,
    kind: 'documental',
  },
  municipalidad: {
    slug: 'municipalidad',
    src: '/images/municipalidad.jpg',
    thumbnail: '/images/thumbs/municipalidad.webp',
    alt: 'Edificio de la Municipalidad Provincial de Celendín frente a la plaza.',
    caption: 'La municipalidad, sede de la vida cívica de la provincia.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_municipalidad.JPG`,
    width: 1920,
    height: 1440,
    documental: true,
    kind: 'documental',
  },
  ayuntamiento: {
    slug: 'ayuntamiento',
    src: '/images/ayuntamiento.jpg',
    alt: 'Palacio municipal de Celendín con la bandera peruana ondeando frente a la Plaza Mayor.',
    caption: 'El pabellón nacional y el palacio municipal frente a la plaza.',
    author: 'Ctebert',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: `${WIKIMEDIA}File:Rathaus_am_Plaza_de_Armas_in_Celend%C3%ADn.JPG`,
    width: 640,
    height: 480,
    documental: true,
    kind: 'documental',
  },
  biblioteca: {
    slug: 'biblioteca',
    src: '/images/biblioteca.jpg',
    alt: 'Sala de lectura de la Biblioteca Municipal de Celendín con mesas de madera, estantes de libros y el escudo provincial.',
    caption: 'Biblioteca Municipal de Celendín: lectura e historia local.',
    author: 'Catatine',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_bibliotecaMunicipal.JPG`,
    width: 1920,
    height: 1440,
    documental: true,
    kind: 'documental',
  },
  celendinNiebla: {
    slug: 'celendin-niebla',
    src: '/images/celendin.jpg',
    alt: 'Las torres celestes de la iglesia del Carmen y los tejados de Celendín entre neblina matinal.',
    caption: 'Celendín al amanecer entre neblina y tejados.',
    author: 'Forte_j20',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn.jpg`,
    width: 600,
    height: 449,
    documental: true,
    kind: 'documental',
  },
  cristo: {
    slug: 'cristo-redentor',
    src: '/images/cristo-redentor.jpg',
    alt: 'Mirador del Cristo Redentor en Celendín, con la ciudad y las montañas al fondo.',
    caption: 'El Cristo Redentor mira la ciudad: el mirador clásico de Celendín.',
    author: 'E3097',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Cristo_Redentor_-_Celendin.jpg`,
    width: 1920,
    height: 1082,
    documental: true,
    kind: 'documental',
  },
  plaza1998: {
    slug: 'plaza-1998',
    src: '/images/plaza-1998.jpg',
    thumbnail: '/images/thumbs/plaza-1998.webp',
    alt: 'Fotografía histórica de la Plaza Mayor y la iglesia de Celendín en 1998.',
    caption: 'La misma plaza en 1998: memoria visual de la ciudad.',
    author: 'Flechav',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn_1998_Plaza_Mayor_e_Iglesia.jpg`,
    width: 606,
    height: 454,
    documental: true,
    kind: 'documental',
  },
  montana: {
    slug: 'unsplash-celendin',
    src: '/images/unsplash-celendin.jpg',
    alt: 'Fotógrafo con trípode frente a un valle de montañas andinas y un arcoíris, en la provincia de Celendín.',
    caption: 'Cordillera y arcoíris en la provincia: el paisaje que rodea la ciudad.',
    author: 'Álvaro Araujo Alcalde',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: `${WIKIMEDIA}File:Celend%C3%ADn,_Peru_(Unsplash).jpg`,
    width: 1920,
    height: 1280,
    documental: true,
    kind: 'documental',
  },
  choctaUno: {
    slug: 'chocta-1',
    src: '/images/chocta-1.jpg',
    alt: 'Chullpas de Chocta en el distrito de Oxamarca, Celendín: estructuras funerarias de piedra cubiertas de vegetación andina.',
    caption: 'Chullpas de Chocta en Oxamarca, Celendín: arquitectura funeraria en piedra.',
    author: 'Mrdoctorwil',
    license: 'FAL 1.3',
    licenseUrl: 'https://artlibre.org/licence/lal/en/',
    sourceUrl: `${WIKIMEDIA}File:Ruinas_la_chocta.jpg`,
    width: 1024,
    height: 768,
    documental: true,
    kind: 'documental',
  },
  choctaDos: {
    slug: 'chocta-2',
    src: '/images/chocta-2.jpg',
    alt: 'Torreón funerario de piedra de las Chullpas de Chocta frente a las quebradas de Oxamarca, Celendín.',
    caption: 'Torreón principal de Chocta y el paisaje altoandino de Oxamarca.',
    author: 'Mrdoctorwil',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: `${WIKIMEDIA}File:LA_CHOCTA_-_Oxamarca.jpg`,
    width: 720,
    height: 540,
    documental: true,
    kind: 'documental',
  },
  carnavalCajamarca: {
    slug: 'carnaval-cajamarca',
    src: '/images/carnaval-cajamarca.jpg',
    alt: 'Jóvenes y vecinos celebrando el carnaval con agua en la Plaza de Armas de Cajamarca.',
    caption: 'Carnaval cajamarquino: juego con agua, comparsas y coplas en la plaza.',
    author: 'Pitxiquin',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Plaza_de_Armas_de_Cajamarca_pel_carnaval_de_2017.jpg`,
    width: 1024,
    height: 768,
    documental: true,
    kind: 'documental',
  },
  semanaSantaAyacucho: {
    slug: 'semana-santa-ayacucho',
    src: '/images/semana-santa-ayacucho.jpg',
    alt: 'Procesión vespertina de Semana Santa andina con anda iluminada con cirios en plaza colonial.',
    caption: 'Semana Santa andina: procesión nocturna y anda de cirios (referencia regional).',
    author: 'Grupotres21',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Semana_Santa_en_Ayacucho_.jpg`,
    width: 1024,
    height: 588,
    documental: true,
    kind: 'documental',
  },
  corpusChristiCusco: {
    slug: 'corpus-christi-cusco',
    src: '/images/corpus-christi-cusco.jpg',
    alt: 'Procesión tradicional de Corpus Christi frente a templo andino de piedra ante numerosos asistentes.',
    caption: 'Corpus Christi andino: procesión tradicional en plaza mayor (referencia regional).',
    author: 'karlnorling',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: `${WIKIMEDIA}File:Corpus_Christi_in_Cusco,_Peru_-_7381788038.jpg`,
    width: 1024,
    height: 768,
    documental: true,
    kind: 'documental',
  },
  pajaToquilla: {
    slug: 'paja-toquilla',
    src: '/images/paja-toquilla.jpg',
    alt: 'Sombreros blancos y canastos tejidos a mano en fibra de paja toquilla.',
    caption: 'Sombreros y cestería artesanal en paja toquilla (fotografía referencial).',
    author: 'Cancillería Ecuador',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl: `${WIKIMEDIA}File:Tejido_tradicional_del_sombreo_de_paja_toquilla_(8562969079).jpg`,
    width: 1024,
    height: 682,
    documental: true,
    kind: 'documental',
  },
  cacaoMercado: {
    slug: 'cacao-mercado',
    src: '/images/cacao-mercado.jpg',
    alt: 'Granos de cacao seco y tostado junto a un molinillo artesanal de madera tallada.',
    caption: 'Cacao tostado y molinillo tradicional de madera (referencia de demostración).',
    author: 'Jorge A. Ramos Ruiz',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: `${WIKIMEDIA}File:Cacao_en_mercado.jpg`,
    width: 1024,
    height: 768,
    documental: true,
    kind: 'documental',
  },
} as const satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS

export const EDITORIAL_MEDIA = {
  miradorElJelij: {
    slug: 'mirador-el-jelij',
    src: '/images/mirador-el-jelij.jpg',
    alt: 'Glamping rústico con techo de paja en el Mirador El Jelij con vista panorámica al valle de Celendín.',
    caption: 'Mirador El Jelij frente al valle de Celendín. Autoría de la toma por confirmar.',
    author: 'Autoría por confirmar (contenido web)',
    license: 'Por confirmar',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Archivo local del proyecto',
    width: 960,
    height: 480,
    documental: true,
    kind: 'usuario',
  },
  cieloNoche: {
    slug: 'cielo-noche',
    src: '/images/cielo-timelapse-noche.webp',
    alt: 'Cielo nocturno estrellado sobre el mirador del Cristo Redentor en Celendín.',
    caption: 'Noche andina estrellada sobre Celendín (fotograma del timelapse de portada).',
    author: 'Autoría por confirmar (timelapse)',
    license: 'Por confirmar',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Fotograma local del timelapse',
    width: 1280,
    height: 720,
    documental: true,
    kind: 'usuario',
  },
  cascadaLaNovia: {
    slug: 'cascada-la-novia-ia',
    src: '/images/generated/cascada-la-novia.webp',
    alt: 'Caída de agua alta y blanca rodeada de rocas con musgo y vegetación andina.',
    caption: 'Cascada La Novia (Sucre, Celendín), vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
  cascadasLangascocha: {
    slug: 'cascadas-langascocha-ia',
    src: '/images/generated/cascadas-langascocha.webp',
    alt: 'Caídas de agua escalonadas entre pastizales verdes y colinas altoandinas.',
    caption: 'Cascadas Langascocha en entorno altoandino, vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
  valleLlanguat: {
    slug: 'valle-llanguat-ia',
    src: '/images/generated/valle-llanguat.webp',
    alt: 'Valle andino con río de montaña, chacras verdes y vapor termal en pozas de piedra.',
    caption: 'Valle de Llanguat y su entorno natural, vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
  cataratasElCornelio: {
    slug: 'cataratas-el-cornelio-ia',
    src: '/images/generated/cataratas-el-cornelio.webp',
    alt: 'Dos caídas de agua paralelas descendiendo por un cañón de bosque nublado andino.',
    caption: 'Cataratas El Cornelio entre farellones cubiertos de neblina, vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
  soldadosHuangashanga: {
    slug: 'soldados-huangashanga-ia',
    src: '/images/generated/soldados-huangashanga.webp',
    alt: 'Columnas rocosas naturales erguidas sobre una meseta altoandina con ichu.',
    caption: 'Formaciones rocosas en Alto Huangashanga, vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
  cavernasDeMuyoc: {
    slug: 'cavernas-de-muyoc-ia',
    src: '/images/generated/cavernas-de-muyoc.webp',
    alt: 'Entrada de una caverna de roca caliza rodeada de helechos y vegetación húmeda.',
    caption: 'Acceso a las Cavernas de Múyoc entre rocas calizas, vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
  gueniasPunta: {
    slug: 'guenias-punta-ia',
    src: '/images/generated/guenias-punta.webp',
    alt: 'Andenes y muros arqueológicos de piedra sobre una cresta de montaña andina.',
    caption: 'Muros de piedra y terrazas de Güeññas Punta en cumbre andina, vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
  complejoLaLechuga: {
    slug: 'complejo-la-lechuga-ia',
    src: '/images/generated/complejo-la-lechuga.webp',
    alt: 'Murallas circulares de piedra en lo alto de un cerro envuelto en neblina andina.',
    caption: 'Complejo La Lechuga / La Fortaleza entre neblina serrana, vista referencial.',
    author: 'Vista referencial',
    license: 'Referencia de prototipo',
    licenseUrl: '',
    sourceUrl: '',
    sourceLabel: 'Imagen referencial del paisaje',
    width: 960,
    height: 720,
    documental: false,
    kind: 'ia',
  },
} as const satisfies Record<string, Photo>

export type AllMediaKey = PhotoKey | keyof typeof EDITORIAL_MEDIA

const ALL_MEDIA: Record<AllMediaKey, Photo> = {
  ...PHOTOS,
  ...EDITORIAL_MEDIA,
}

const PLACE_PHOTOS: Partial<Record<string, readonly AllMediaKey[]>> = {
  'plaza-mayor-iglesia-del-carmen': [
    'catedral',
    'plazaIglesia',
    'plazaUno',
    'plazaDos',
    'plazaTres',
    'municipalidad',
    'plaza1998',
  ],
  'mirador-san-isidro-cristo-redentor': ['cristo'],
  'cerro-jelij': ['miradorElJelij'],
  'cascada-la-novia': ['cascadaLaNovia'],
  'cascadas-langascocha': ['cascadasLangascocha'],
  'valle-de-llanguat': ['valleLlanguat'],
  'cataratas-el-cornelio': ['cataratasElCornelio'],
  'soldados-de-alto-huangashanga': ['soldadosHuangashanga'],
  'chullpas-de-chocta': ['choctaUno', 'choctaDos'],
  'cavernas-de-muyoc': ['cavernasDeMuyoc'],
  'guenias-punta': ['gueniasPunta'],
  'complejo-la-lechuga-la-fortaleza': ['complejoLaLechuga'],
}

const FESTIVITY_PHOTOS: Partial<Record<string, AllMediaKey>> = {
  carnaval: 'carnavalCajamarca',
  'semana-santa': 'semanaSantaAyacucho',
  'corpus-christi': 'corpusChristiCusco',
  'virgen-del-carmen': 'plazaIglesia',
  'fiestas-patrias': 'ayuntamiento',
  navidad: 'cieloNoche',
  'otras-fiestas-distritales': 'montana',
}

const BUSINESS_PHOTOS: Partial<Record<string, AllMediaKey>> = {
  'taller-de-paja-toquilla-demo': 'pajaToquilla',
  'chocolateria-artesanal-demo': 'cacaoMercado',
}

export function photosForPlace(slug: string): readonly Photo[] {
  return PLACE_PHOTOS[slug]?.map((key) => ALL_MEDIA[key]) ?? []
}

export function photoForPlace(slug: string): Photo | null {
  return photosForPlace(slug)[0] ?? null
}

export function photoForFestivity(slug: string): Photo | null {
  const key = FESTIVITY_PHOTOS[slug]
  return key ? ALL_MEDIA[key] : null
}

export function photoForBusiness(slug: string): Photo | null {
  const key = BUSINESS_PHOTOS[slug]
  return key ? ALL_MEDIA[key] : null
}

export function photoByKey(key: PhotoKey): Photo {
  return PHOTOS[key]
}

/** Lista de fotografías documentales para la página de créditos y el pie de página. */
export const PHOTO_CREDITS: readonly Photo[] = Object.values(PHOTOS)
