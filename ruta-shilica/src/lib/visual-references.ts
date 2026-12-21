export interface VisualReference {
  readonly type: 'photos' | 'video' | 'source'
  readonly title: string
  readonly publisher: string
  readonly url: string
}

const inventory = (id: number) =>
  `https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=${id}`
const region = (id: number) => `https://destino.regioncajamarca.gob.pe/atractivo/${id}`

// Enlaces a las páginas originales. Las fotos y los videos externos se sirven allí.
const REFERENCES: Partial<Record<string, readonly VisualReference[]>> = {
  'plaza-mayor-iglesia-del-carmen': [
    {
      type: 'video',
      title: 'Recorrido por la Plaza de Armas',
      publisher: 'YouTube',
      url: 'https://www.youtube.com/watch?v=YCmQneha8E8',
    },
  ],
  'mirador-san-isidro-cristo-redentor': [
    { type: 'photos', title: 'Vistas del mirador San Isidro', publisher: 'Destino Cajamarca', url: region(3) },
  ],
  'cerro-jelij': [
    { type: 'photos', title: 'El cerro Jelij', publisher: 'Destino Cajamarca', url: region(2) },
  ],
  'cascada-la-novia': [
    { type: 'photos', title: 'Cascada La Novia', publisher: 'Destino Cajamarca', url: region(1) },
    {
      type: 'video',
      title: 'La cascada La Novia en video',
      publisher: 'César Robles · YouTube',
      url: 'https://www.youtube.com/watch?v=AU3OeW5tiqg',
    },
  ],
  'cascadas-langascocha': [
    { type: 'photos', title: 'Caídas de agua Langascocha', publisher: 'Destino Cajamarca', url: region(4) },
    {
      type: 'video',
      title: 'Reportaje sobre la cascada Langascocha',
      publisher: 'YouTube',
      url: 'https://www.youtube.com/watch?v=Hv0DDWS0e6I',
    },
  ],
  'valle-de-llanguat': [
    {
      type: 'photos',
      title: 'Vistas del valle y del sendero',
      publisher: 'Wikiexplora',
      url: 'https://www.wikiexplora.com/Celend%C3%ADn_-_Valle_de_LLanguat#Galer.C3.ADa_de_fotos',
    },
    {
      type: 'video',
      title: 'El valle de Llanguat',
      publisher: 'Orlando Guevara · YouTube',
      url: 'https://www.youtube.com/watch?v=QsuQVdwtj2U',
    },
  ],
  'cataratas-el-cornelio': [
    { type: 'photos', title: 'Galería de El Cornelio', publisher: 'MINCETUR', url: inventory(13292) },
    {
      type: 'photos',
      title: 'Catarata El Cornelio en la guía de aviturismo',
      publisher: 'DIRCETUR Cajamarca · Guía Inca Finch',
      url: 'https://dircetur.regioncajamarca.gob.pe/media/portal/RMSTZ/documento/19001/Gu%C3%ADa_de_Aviturismo_Inca_Finch.pdf?r=1636297853#page=61',
    },
  ],
  'soldados-de-alto-huangashanga': [
    { type: 'photos', title: 'Galería del bosque megalítico', publisher: 'MINCETUR', url: inventory(6249) },
  ],
  'chullpas-de-chocta': [
    { type: 'photos', title: 'Galería del complejo La Chocta', publisher: 'MINCETUR', url: inventory(665) },
  ],
  'cavernas-de-muyoc': [
    {
      type: 'photos',
      title: 'Tres vistas de las cavernas',
      publisher: 'Cielo Azul del Edén',
      url: 'https://celendinx.blogspot.com/p/recursos-turisticos-en-celendin.html#:~:text=Cavernas%20de%20M%C3%BAyoc',
    },
  ],
  'guenias-punta': [
    {
      type: 'source',
      title: 'Güeñas Punta en la propuesta de ruta turística',
      publisher: 'Congreso de la República',
      url: 'https://comunicaciones.congreso.gob.pe/noticias/declaran-de-interes-nacional-creacion-de-la-ruta-turistica-de-la-provincia-de-celendin-en-cajamarca/',
    },
  ],
  'complejo-la-lechuga-la-fortaleza': [
    {
      type: 'source',
      title: 'Complejo La Lechuga en el inventario turístico',
      publisher: 'Universidad Nacional de Cajamarca',
      url: 'https://repositorio.unc.edu.pe/bitstream/handle/20.500.14074/2517/TESIS%20FINAL%20SONIA.pdf?sequence=1#page=73',
    },
  ],
}

export function visualReferencesForPlace(slug: string): readonly VisualReference[] {
  return REFERENCES[slug] ?? []
}
