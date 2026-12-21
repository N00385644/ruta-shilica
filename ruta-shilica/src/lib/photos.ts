/**
 * Catálogo de fotografía documental.
 *
 * Regla del proyecto: una fotografía solo ilustra el lugar que realmente
 * muestra. Cuando no existe una imagen del lugar concreto, la ficha usa una
 * ilustración declarada como tal y nunca una foto de otro sitio.
 *
 * Todas las imágenes están registradas en `docs/assets-licenses.md` y se
 * sirven localmente desde `public/images` para no depender de un CDN externo.
 */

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
  readonly width: number
  readonly height: number
  /** `true` solo cuando la imagen muestra el lugar concreto de la ficha. */
  readonly documental: boolean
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
  },
} as const satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS

/** Solo fotos que muestran el atractivo o una vista tomada desde él. */
const PLACE_PHOTOS: Partial<Record<string, readonly PhotoKey[]>> = {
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
}

export function photosForPlace(slug: string): readonly Photo[] {
  return PLACE_PHOTOS[slug]?.map((key) => PHOTOS[key]) ?? []
}

export function photoForPlace(slug: string): Photo | null {
  return photosForPlace(slug)[0] ?? null
}

export function photoByKey(key: PhotoKey): Photo {
  return PHOTOS[key]
}

/** Lista para la página de créditos y el pie de página. */
export const PHOTO_CREDITS: readonly Photo[] = Object.values(PHOTOS)
