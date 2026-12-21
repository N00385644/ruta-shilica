-- =====================================================================
-- Ruta Shilica · Datos semilla
--
-- Datos semilla de demostración. NO son contenido verificado. Nada aquí
-- debe publicarse sin revisión editorial.
--
-- Reglas aplicadas en esta semilla:
--   · Todas las filas llevan el marcador `demo_seed` y permanecen en
--     estado 'draft' / 'pending_review' / 'pending'.
--   · geography queda en NULL: las coordenadas son dato de campo y solo
--     se registran después del levantamiento con verificación en campo.
--   · No se inventan precios, horarios, distancias, coordenadas,
--     cobertura, disponibilidad ni condiciones de acceso.
--   · Las festividades se insertan sin fechas: las fechas exactas vienen
--     del calendario anual oficial.
--   · `app_meta` registra la versión del esquema aplicada.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Distritos de la provincia de Celendín (12)
-- ---------------------------------------------------------------------
insert into public.districts (name, slug, status) values
  ('Celendín', 'celendin', 'draft'),
  ('Chumuch', 'chumuch', 'draft'),
  ('Cortegana', 'cortegana', 'draft'),
  ('Huasmín', 'huasmin', 'draft'),
  ('Jorge Chávez', 'jorge-chavez', 'draft'),
  ('José Gálvez', 'jose-galvez', 'draft'),
  ('La Libertad de Pallán', 'la-libertad-de-pallan', 'draft'),
  ('Miguel Iglesias', 'miguel-iglesias', 'draft'),
  ('Oxamarca', 'oxamarca', 'draft'),
  ('Sorochuco', 'sorochuco', 'draft'),
  ('Sucre', 'sucre', 'draft'),
  ('Utco', 'utco', 'draft')
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- Categorías de contenido (10)
-- ---------------------------------------------------------------------
insert into public.categories (name, slug, status) values
  ('Patrimonio', 'patrimonio', 'draft'),
  ('Naturaleza', 'naturaleza', 'draft'),
  ('Mirador', 'mirador', 'draft'),
  ('Arqueología', 'arqueologia', 'draft'),
  ('Geología', 'geologia', 'draft'),
  ('Cultura', 'cultura', 'draft'),
  ('Artesanía', 'artesania', 'draft'),
  ('Gastronomía', 'gastronomia', 'draft'),
  ('Paisaje', 'paisaje', 'draft'),
  ('Valle', 'valle', 'draft')
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- Lugares del inventario (12)
--
-- Nota sobre coordenadas: geography se inserta explícitamente en NULL.
-- El plan prohíbe publicar contenido con coordenadas no confirmadas; las
-- coordenadas deben añadirse después de la verificación en campo y con
-- licencia del medio registrada.
--
-- Nota sobre distritos: solo se asigna district_id cuando el lugar está
-- en el área urbana de Celendín; el resto queda NULL hasta confirmar su
-- adscripción distrital.
-- ---------------------------------------------------------------------
insert into public.places (
  district_id, category_id, slug, title, body,
  verification_status, publication_status, source_url, access_status, geography
)
select
  d.id,
  c.id,
  v.slug,
  v.title,
  v.body,
  'pending_review'::public.verification_status,
  'draft'::public.publication_status,
  v.source_url,
  'unknown'::public.access_status,
  null::extensions.geography(Point, 4326)
from (values
  ('celendin', 'patrimonio', 'plaza-mayor-iglesia-nuestra-senora-del-carmen',
   'Plaza Mayor e Iglesia Nuestra Señora del Carmen',
   '[demo_seed] Plaza principal e iglesia matriz de Celendín, dedicadas a Nuestra Señora del Carmen. La ficha pertenece al inventario editorial y está pendiente de verificación en campo: sin coordenadas, horarios ni costos confirmados.',
   'https://www.destinocajamarca.com/'),

  ('celendin', 'mirador', 'mirador-san-isidro-cristo-redentor',
   'Mirador San Isidro / Cristo Redentor',
   '[demo_seed] Mirador del inventario provincial que ofrece vista al valle de Celendín. Accesibilidad, señalización y condiciones de seguridad no están verificadas.',
   'https://www.destinocajamarca.com/'),

  (null, 'geologia', 'cerro-jelij',
   'Cerro Jelij',
   '[demo_seed] Cerro del entorno de Celendín, registrado en el inventario por su valor geológico y paisajístico. Coordenadas, cota y vía de acceso se anotan solo después del levantamiento en campo.',
   'https://www.destinocajamarca.com/'),

  (null, 'naturaleza', 'cascada-la-novia',
   'Cascada La Novia',
   '[demo_seed] Cascada cercana a Celendín, registrada en el inventario provincial entre los saltos de agua emblemáticos. Distancia, tiempo de acceso y temporada de mayor caudal no están verificados.',
   'https://www.mincetur.gob.pe/'),

  (null, 'naturaleza', 'cascadas-langascocha',
   'Cascadas Langascocha',
   '[demo_seed] Conjunto de cascadas del inventario provincial de Celendín. Número de saltos, acceso y estado del sendero permanecen sin verificar.',
   'https://www.mincetur.gob.pe/'),

  (null, 'valle', 'valle-de-llanguat',
   'Valle de Llanguat',
   '[demo_seed] Valle del inventario provincial, referencia de paisaje de la zona. Puntos de observación, senderos y límites comunales quedan pendientes de verificación.',
   'https://www.destinocajamarca.com/'),

  (null, 'naturaleza', 'cataratas-el-cornelio',
   'Cataratas El Cornelio',
   '[demo_seed] Grupo de cataratas del inventario turístico de la provincia. Condiciones de acceso, señalización y temporada de visita no están verificadas.',
   'https://www.mincetur.gob.pe/'),

  (null, 'naturaleza', 'soldados-de-alto-huangashanga',
   'Soldados de Alto Huangashanga',
   '[demo_seed] Formación boscosa del alto Huangashanga, conocida por el conjunto de árboles con siluetas antropomórficas. Ubicación exacta, recorrido y estado de conservación sin verificar.',
   'https://commons.wikimedia.org/wiki/Category:Celend%C3%ADn'),

  (null, 'arqueologia', 'chullpas-de-chocta',
   'Chullpas de Chocta',
   '[demo_seed] Conjunto de chullpas (toros funerarios de barro) del inventario arqueológico provincial. Datación, estado de conservación y medidas de resguardo no están verificadas.',
   'https://www.congreso.gob.pe/'),

  (null, 'naturaleza', 'cavernas-de-muyoc',
   'Cavernas de Múyoc',
   '[demo_seed] Sistema de cavernas del inventario provincial, de interés geológico y arqueológico. Acceso, condiciones de seguridad y requisitos de visita están pendientes de verificación.',
   'https://www.congreso.gob.pe/'),

  (null, 'mirador', 'guenias-punta',
   'Güeññas Punta',
   '[demo_seed] Punto de vista registrado en el inventario como Güeññas Punta. Coordenadas, accesibilidad del mirador y condiciones de visibilidad no están verificadas.',
   'https://www.destinocajamarca.com/'),

  ('celendin', 'patrimonio', 'complejo-la-lechuga-la-fortaleza',
   'Complejo La Lechuga / La Fortaleza',
   '[demo_seed] Conjunto arqueológico registrado en el inventario bajo los nombres La Lechuga y La Fortaleza. Estado de conservación, horario de visita y tarifa de ingreso no están verificados.',
   'https://commons.wikimedia.org/wiki/Category:Celend%C3%ADn')
) as v(district_slug, category_slug, slug, title, body, source_url)
left join public.districts d on d.slug = v.district_slug
join public.categories c on c.slug = v.category_slug
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- Festividades estacionales (3)
--
-- theme_id sigue el cuadro estacional del plan (carnaval, semana-santa,
-- virgen-del-carmen). starts_at y ends_at se dejan en NULL: las fechas
-- exactas provienen del calendario anual oficial de cada año.
-- ---------------------------------------------------------------------
insert into public.festivities (
  district_id, title, slug, theme_id, theme_tokens, priority,
  description, verification_status, publication_status, starts_at, ends_at
)
select
  d.id,
  v.title,
  v.slug,
  v.theme_id,
  '{}'::jsonb,
  'normal'::public.theme_priority,
  v.description,
  'pending_review'::public.verification_status,
  'draft'::public.publication_status,
  null::timestamptz,
  null::timestamptz
from (values
  ('celendin', 'Carnaval de Celendín', 'carnaval-de-celendin', 'carnaval',
   '[demo_seed] Festividad del cuadro estacional del plan. La fecha depende del calendario oficial anual y no está confirmada; no se publica hasta verificarla.'),
  ('celendin', 'Semana Santa en Celendín', 'semana-santa-en-celendin', 'semana-santa',
   '[demo_seed] Festividad del cuadro estacional del plan. Días, procesiones y programa se confirmarán con el calendario oficial y la parish local.'),
  ('celendin', 'Fiestas de la Virgen del Carmen', 'fiestas-de-la-virgen-del-carmen', 'virgen-del-carmen',
   '[demo_seed] Festividad del cuadro estacional del plan. Fechas y programa oficial pendientes de verificación anual.')
) as v(district_slug, title, slug, theme_id, description)
join public.districts d on d.slug = v.district_slug
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- Preguntas frecuentes (8)
--
-- Todas quedan en 'draft'. Cada respuesta declara explícitamente que la
-- información no está verificada y no incluye precios, coordenadas,
-- horarios ni distancias inventadas.
-- ---------------------------------------------------------------------
insert into public.knowledge (question, answer, locale, version, publication_status, updated_at) values
  ('¿Qué puedo visitar en Celendín?',
   '[demo_seed] El inventario editorial propone doce lugares de la provincia, entre ellos la Plaza Mayor, el Cerro Jelij, la Cascada La Novia y las Cavernas de Múyoc. La lista completa, su estado de verificación, los horarios y las condiciones de acceso todavía no están verificados: la respuesta se publica solo después de la revisión editorial de cada ficha.',
   'es', 1, 'draft', now()),

  ('¿Dónde compro paja toquilla?',
   '[demo_seed] La artesanía en paja toquilla es una tradición de la provincia de Cajamarca, pero esta versión no tiene verificados los puntos de venta concretos, sus horarios, precios ni datos de contacto. No se publicarán esos datos hasta que el equipo editorial los confirme con la fuente primaria.',
   'es', 1, 'draft', now()),

  ('¿Cuándo es el Carnaval en Celendín?',
   '[demo_seed] El Carnaval forma parte del cuadro estacional del plan, pero su fecha cambia cada año y depende del calendario oficial. En esta versión la fecha no está verificada (starts_at vacío), por lo que no se muestra ninguna fecha estimada; se publicará solo cuando exista confirmación oficial.',
   'es', 1, 'draft', now()),

  ('¿Cómo llego a la Cascada La Novia?',
   '[demo_seed] La Cascada La Novia está registrada en el inventario provincial de Celendín. Las rutas de acceso, las distancias, los tiempos de traslado y el transporte disponible no están verificados en esta versión. Consulta con la oficina de turismo de Celendín el programa de acceso vigente antes de organizar la visita.',
   'es', 1, 'draft', now()),

  ('¿Qué platillos son típicos?',
   '[demo_seed] La cocina de Celendín se apoya en ingredientes de sierra y en técnicas de la región. Los platillos concretos, los lugares donde servirlos, sus precios y horarios no están verificados en esta versión; esta respuesta se completará con fuentes verificadas antes de publicarse.',
   'es', 1, 'draft', now()),

  ('¿Hay dónde alojarse?',
   '[demo_seed] La provincia cuenta con opciones de hospedaje, pero el listado de establecimientos, las tarifas, la disponibilidad y los datos de contacto no están verificados. La respuesta se publicará cuando cada negocio haya completado su verificación comercial.',
   'es', 1, 'draft', now()),

  ('¿Qué distancias hay entre cascadas?',
   '[demo_seed] No hay distancias verificadas entre las cascadas en esta versión. Las rutas se mantienen separadas por destino hasta que exista un levantamiento en campo que confirme longitud, tiempo de recorrido, permisos y condiciones reales.',
   'es', 1, 'draft', now()),

  ('¿Puedo visitar las cavernas de Múyoc?',
   '[demo_seed] Las Cavernas de Múyoc figuran en el inventario provincial. El acceso, el horario, el número de visitantes y las condiciones de seguridad no están verificados; consulta con la oficina de turismo de Celendín y sigue las indicaciones locales antes de la visita.',
   'es', 1, 'draft', now())
on conflict (question, locale) do nothing;

-- ---------------------------------------------------------------------
-- Negocios de demostración (2)
--
-- owner_id queda en NULL: el propietario se asigna cuando exista la
-- cuenta de autenticación correspondiente. Ningún negocio de la semilla
-- pasa a estado 'active' sin verificación comercial.
-- ---------------------------------------------------------------------
insert into public.businesses (
  owner_id, name, slug, description, category, status,
  geography, hours, terms_accepted_at
)
select
  null::uuid,
  v.name,
  v.slug,
  v.description,
  v.category,
  'pending'::public.business_status,
  null::extensions.geography(Point, 4326),
  null::text,
  null::timestamptz
from (values
  ('Demo Tienda de Artesanía', 'demo-tienda-de-artesania', 'artesania',
   '[demo_seed] Negocio ficticio de demostración para pruebas de catálogo y pedidos. No representa un comercio real y no debe presentarse como información local verificada.'),
  ('Demo Panadería', 'demo-panaderia', 'gastronomia',
   '[demo_seed] Negocio ficticio de demostración para pruebas de pedidos y reparto. No representa un comercio real, no tiene precios ni horarios validados.')
) as v(name, slug, category, description)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- Marcadores del esquema
-- ---------------------------------------------------------------------
insert into public.app_meta (key, value, updated_at) values
  ('schema_version', '{"version": 1, "migration": "0001_init_schema"}'::jsonb, now()),
  ('content_seed', '{"marker": "demo_seed", "verified": false}'::jsonb, now())
on conflict (key) do update
  set value = excluded.value,
      updated_at = now();
