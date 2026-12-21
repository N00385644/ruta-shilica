-- =====================================================================
-- Ruta Shilica · Esquema inicial · 0001_init_schema.sql
--
-- Convenciones: identificadores en inglés; comentarios y mensajes en
-- español. Claves uuid (gen_random_uuid/pgcrypto). Dinero en céntimos
-- enteros. Fechas timestamptz en UTC. Geometría en
-- extensions.geography(Point/LineString, 4326). El contenido editorial
-- nace en 'draft' y solo se publica por función controlada.
-- =====================================================================
-- migrate:up

create extension if not exists postgis with schema extensions;
create extension if not exists pgcrypto with schema extensions;

-- Enumeraciones (idempotentes: se comprueba pg_type antes de crearlas)
do $$
declare
  v_defs jsonb := jsonb_build_object(
    'verification_status', 'draft,pending_review,verified,rejected',
    'publication_status', 'draft,published,archived',
    'content_status', 'draft,pending,approved,rejected,published',
    'route_mode', 'foot,bike,car,motor',
    'difficulty', 'easy,moderate,difficult',
    'access_status', 'open,restricted,unknown',
    'order_status', 'requested,quoted,confirmed,assigned,purchasing,en_route,delivered,closed,rejected,cancelled,expired,disputed,refunded',
    'business_status', 'pending,active,suspended,closed',
    'membership_role', 'owner,manager,staff',
    'moderation_state', 'pending,approved,rejected',
    'theme_priority', 'low,normal,high,exclusive'
  );
  v_name text;
  v_values text;
begin
  for v_name in select jsonb_object_keys(v_defs) loop
    if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where t.typname = v_name and n.nspname = 'public') then
      select string_agg(format('%L', trim(x)), ', ') into v_values
        from unnest(string_to_array(v_defs ->> v_name, ',')) as x;
      execute format('create type public.%I as enum (%s)', v_name, v_values);
    end if;
  end loop;
end $$;

-- Identidad, catálogo y contenido
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text, locale text not null default 'es',
  preferences jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.districts (
  id uuid primary key default gen_random_uuid(),
  name text not null, slug text not null unique,
  parent_id uuid references public.districts(id) on delete set null, status public.content_status not null default 'draft'
);
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null, slug text not null unique,
  parent_id uuid references public.categories(id) on delete set null, status public.content_status not null default 'draft'
);
create table if not exists public.places (
  id uuid primary key default gen_random_uuid(),
  district_id uuid references public.districts(id) on delete set null,
  category_id uuid references public.categories(id) on delete set null,
  slug text not null unique, title text not null, title_en text, body text, body_en text,
  geography extensions.geography(Point, 4326),
  verification_status public.verification_status not null default 'draft',
  reviewed_at timestamptz, source_url text,
  access_status public.access_status not null default 'unknown', difficulty public.difficulty,
  hours text, contact text, cost text, risks text,
  publication_status public.publication_status not null default 'draft', published_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.routes (
  id uuid primary key default gen_random_uuid(),
  place_id uuid references public.places(id) on delete cascade,
  geometry extensions.geography(LineString, 4326), mode public.route_mode,
  distance_m numeric(10,2), duration_s integer, difficulty public.difficulty,
  verified_at timestamptz, source text, gpx_path text, status public.content_status not null default 'draft'
);
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  url text not null, author text, license text, source_url text, alt text,
  permission_status public.content_status not null default 'draft', checksum text, created_at timestamptz not null default now()
);
create table if not exists public.place_media (
  place_id uuid not null references public.places(id) on delete cascade,
  media_id uuid not null references public.media(id) on delete cascade, primary key (place_id, media_id)
);
create table if not exists public.festivities (
  id uuid primary key default gen_random_uuid(),
  district_id uuid references public.districts(id) on delete set null,
  title text not null, slug text not null unique,
  starts_at timestamptz, ends_at timestamptz,
  theme_id text, theme_tokens jsonb not null default '{}'::jsonb,
  priority public.theme_priority not null default 'normal',
  program_url text, description text,
  image_media_id uuid references public.media(id) on delete set null,
  verification_status public.verification_status not null default 'draft',
  reviewed_at timestamptz, publication_status public.publication_status not null default 'draft'
);

-- Comercio: negocios, catálogo, pedidos y pagos
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  name text not null, slug text not null unique, description text,
  geography extensions.geography(Point, 4326),
  address text, phone text, email text, hours text, category text,
  status public.business_status not null default 'pending', terms_accepted_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.memberships (
  user_id uuid not null references auth.users(id) on delete cascade,
  business_id uuid not null references public.businesses(id) on delete cascade,
  role public.membership_role not null default 'staff',
  created_at timestamptz not null default now(), primary key (user_id, business_id)
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  title text not null, description text,
  price_cents integer check (price_cents >= 0),
  availability text, valid_from timestamptz, valid_to timestamptz,
  media_id uuid references public.media(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  title text not null, description text,
  discount_pct numeric(5,2) check (discount_pct >= 0 and discount_pct <= 100),
  starts_at timestamptz, ends_at timestamptz, verified_at timestamptz,
  verification_status public.verification_status not null default 'pending',
  publication_status public.publication_status not null default 'draft'
);
create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  business_id uuid not null references public.businesses(id) on delete cascade,
  reserved_for timestamptz, party_size integer check (party_size > 0),
  amount_cents integer check (amount_cents >= 0),
  status text not null default 'requested', cancellation_reason text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete restrict,
  courier_id uuid references auth.users(id) on delete set null,
  business_id uuid references public.businesses(id) on delete set null,
  status public.order_status not null default 'requested',
  quote_cents integer check (quote_cents >= 0),
  purchase_limit_cents integer check (purchase_limit_cents >= 0),
  delivery_fee_cents integer check (delivery_fee_cents >= 0),
  total_cents integer check (total_cents >= 0),
  delivery_address text, delivery_notes text, idempotency_key text unique,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), closed_at timestamptz
);
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  title text not null, quantity integer not null check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0), notes text
);
create table if not exists public.order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  actor_id uuid, from_status public.order_status, to_status public.order_status,
  evidence_path text, verified_by uuid, created_at timestamptz not null default now()
);
create table if not exists public.receipts (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  kind text not null, storage_path text not null, mime_type text,
  amount_cents integer check (amount_cents >= 0), created_at timestamptz not null default now(), verified_at timestamptz
);
create table if not exists public.couriers (
  user_id uuid primary key references auth.users(id) on delete cascade,
  verification_state public.content_status not null default 'pending',
  rating numeric(2,1), settlement_state text not null default 'pending',
  private_data jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create table if not exists public.payouts (
  id uuid primary key default gen_random_uuid(),
  courier_id uuid not null references auth.users(id) on delete cascade,
  period_start date not null, period_end date not null,
  amount_cents integer not null check (amount_cents >= 0), state text not null default 'pending', settled_at timestamptz
);
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text not null, external_ref text not null unique,
  amount_cents integer not null check (amount_cents >= 0),
  currency char(3) not null default 'PEN', state text not null default 'pending',
  verified_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.refunds (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.payments(id) on delete cascade,
  amount_cents integer not null check (amount_cents >= 0),
  state text not null default 'pending', reason text, created_at timestamptz not null default now()
);

-- Comunidad: favoritos, reseñas, sellos y base de conocimiento
create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  place_id uuid not null references public.places(id) on delete cascade,
  created_at timestamptz not null default now(), primary key (user_id, place_id)
);
create table if not exists public.business_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  business_id uuid not null references public.businesses(id) on delete cascade,
  created_at timestamptz not null default now(), primary key (user_id, business_id)
);
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  place_id uuid references public.places(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete cascade,
  rating integer not null check (rating between 1 and 5), body text,
  moderation_state public.moderation_state not null default 'pending', evidence text, created_at timestamptz not null default now()
);
create table if not exists public.stamps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  place_id uuid not null references public.places(id) on delete cascade,
  code text not null, evidence text, issued_at timestamptz not null default now(), verified_at timestamptz, unique (user_id, place_id)
);
create table if not exists public.knowledge (
  id uuid primary key default gen_random_uuid(),
  question text not null, answer text, answer_en text,
  locale text not null default 'es',
  place_id uuid references public.places(id) on delete set null,
  business_id uuid references public.businesses(id) on delete set null,
  source_url text, version integer not null default 1,
  publication_status public.publication_status not null default 'draft', updated_at timestamptz not null default now()
);
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid, action text not null, entity text not null, entity_id uuid,
  payload jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create table if not exists public.route_guides (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  place_id uuid references public.places(id) on delete set null,
  title text not null, gpx_path text,
  geometry extensions.geography(LineString, 4326), created_at timestamptz not null default now()
);
create table if not exists public.app_meta (
  key text primary key, value jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now()
);
-- PIN de entrega de un solo uso: solo se almacena el hash.
create table if not exists public.delivery_pins (
  order_id uuid primary key references public.orders(id) on delete cascade,
  pin_hash text not null, attempts integer not null default 0, consumed_at timestamptz, locked_at timestamptz
);

-- Índices: geometría (PostGIS), texto completo (español), claves foráneas y
-- de consulta frecuente. El UNIQUE de places.slug ya crea el índice único.
create index if not exists places_geography_gist on public.places using gist (geography);
create index if not exists routes_geometry_gist on public.routes using gist (geometry);
create index if not exists businesses_geography_gist on public.businesses using gist (geography);
create index if not exists route_guides_geometry_gist on public.route_guides using gist (geometry);
create index if not exists places_search_idx on public.places using gin (to_tsvector('spanish'::regconfig, coalesce(title, '') || ' ' || coalesce(body, '')));
create index if not exists knowledge_search_idx on public.knowledge using gin (to_tsvector('spanish'::regconfig, coalesce(question, '') || ' ' || coalesce(answer, '')));
create index if not exists districts_parent_id_idx on public.districts (parent_id);
create index if not exists categories_parent_id_idx on public.categories (parent_id);
create index if not exists places_district_id_idx on public.places (district_id); create index if not exists places_category_id_idx on public.places (category_id);
create index if not exists routes_place_id_idx on public.routes (place_id); create index if not exists place_media_media_id_idx on public.place_media (media_id);
create index if not exists festivities_district_id_idx on public.festivities (district_id);
create index if not exists festivities_image_media_id_idx on public.festivities (image_media_id);
create index if not exists businesses_owner_id_idx on public.businesses (owner_id);
create index if not exists memberships_business_id_idx on public.memberships (business_id);
create index if not exists products_business_id_idx on public.products (business_id); create index if not exists products_media_id_idx on public.products (media_id);
create index if not exists promotions_business_id_idx on public.promotions (business_id);
create index if not exists reservations_user_id_idx on public.reservations (user_id);
create index if not exists reservations_business_id_idx on public.reservations (business_id);
create index if not exists orders_customer_id_idx on public.orders (customer_id); create index if not exists orders_courier_id_idx on public.orders (courier_id);
create index if not exists orders_business_id_idx on public.orders (business_id);
create index if not exists order_items_order_id_idx on public.order_items (order_id);
create index if not exists order_events_order_id_idx on public.order_events (order_id);
create index if not exists receipts_order_id_idx on public.receipts (order_id); create index if not exists payouts_courier_id_idx on public.payouts (courier_id);
create index if not exists payments_order_id_idx on public.payments (order_id); create index if not exists refunds_payment_id_idx on public.refunds (payment_id);
create index if not exists favorites_place_id_idx on public.favorites (place_id);
create index if not exists business_favorites_business_id_idx on public.business_favorites (business_id);
create index if not exists reviews_user_id_idx on public.reviews (user_id); create index if not exists reviews_place_id_idx on public.reviews (place_id);
create index if not exists reviews_business_id_idx on public.reviews (business_id); create index if not exists stamps_user_id_idx on public.stamps (user_id);
create index if not exists stamps_place_id_idx on public.stamps (place_id); create index if not exists knowledge_place_id_idx on public.knowledge (place_id);
create index if not exists knowledge_business_id_idx on public.knowledge (business_id);
create index if not exists route_guides_user_id_idx on public.route_guides (user_id);
create index if not exists route_guides_place_id_idx on public.route_guides (place_id);
create index if not exists places_publication_status_idx on public.places (publication_status);
create index if not exists festivities_starts_at_idx on public.festivities (starts_at); create index if not exists orders_status_idx on public.orders (status);
create index if not exists audit_logs_created_at_idx on public.audit_logs (created_at);
create unique index if not exists knowledge_question_locale_key on public.knowledge (question, locale);

-- Disparadores de updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public, extensions
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

do $$
declare
  v_table text;
begin
  foreach v_table in array array['profiles','places','businesses','products','reservations','orders','knowledge'] loop
    execute format('drop trigger if exists %I on public.%I', 'trg_' || v_table || '_updated_at', v_table);
    execute format('create trigger %I before update on public.%I for each row execute function public.set_updated_at()',
      'trg_' || v_table || '_updated_at', v_table);
  end loop;
end $$;

-- Búsqueda de lugares (usa el índice GIN de texto completo)
create or replace function public.search_places(search_query text)
returns table (id uuid, title text, slug text, rank real)
language sql stable set search_path = public, extensions
as $$
  select p.id, p.title, p.slug,
    ts_rank(to_tsvector('spanish'::regconfig, coalesce(p.title, '') || ' ' || coalesce(p.body, '')),
      websearch_to_tsquery('spanish', search_query)) as rank
  from public.places p
  where to_tsvector('spanish'::regconfig, coalesce(p.title, '') || ' ' || coalesce(p.body, ''))
        @@ websearch_to_tsquery('spanish', search_query)
  order by 4 desc;
$$;

-- Motor de estados de pedidos.
-- Toda transición pasa por esta función: valida la pareja (estado actual,
-- estado destino), valida quién la ejecuta, deja traza en order_events y
-- actualiza la orden en la misma transacción.
create or replace function public.transition_order(
  p_order_id uuid,
  p_to_status public.order_status,
  p_actor_id uuid default null,
  p_evidence_path text default null
)
returns public.orders
language plpgsql security definer set search_path = public, extensions
as $$
declare
  v_order public.orders%rowtype;
  v_actor uuid := coalesce(p_actor_id, auth.uid());
  v_claims jsonb := coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb);
  v_has_claims boolean := btrim(coalesce(current_setting('request.jwt.claims', true), '')) <> '';
  v_role text := coalesce(v_claims ->> 'role', '');
  v_app_role text := coalesce(v_claims #>> '{app_metadata,role}', '');
  v_is_admin boolean := v_role = 'service_role' or v_role = 'admin' or v_app_role = 'admin' or not v_has_claims;
  v_is_customer boolean;
  v_is_courier boolean;
  v_is_business boolean;
  v_allowed boolean := false;
begin
  if p_order_id is null or p_to_status is null then raise exception 'Orden y estado de destino son obligatorios.'; end if;
  select * into v_order from public.orders o where o.id = p_order_id for update;
  if not found then raise exception 'La orden % no existe.', p_order_id; end if;
  if v_order.status = p_to_status then raise exception 'La orden % ya se encuentra en estado %.', p_order_id, p_to_status; end if;
  -- Transiciones admitidas por el motor de estados.
  if not exists (
    select 1 from jsonb_each_text(
      '{"requested":"quoted,cancelled,expired,rejected","quoted":"confirmed,cancelled,expired,rejected",
        "confirmed":"assigned,purchasing,cancelled,disputed","assigned":"purchasing,en_route,cancelled,disputed",
        "purchasing":"en_route,delivered,cancelled,disputed","en_route":"delivered,disputed",
        "delivered":"closed,disputed,refunded","closed":"refunded,disputed","disputed":"closed,refunded"}'::jsonb
    ) m
    where m.key = v_order.status::text
      and p_to_status::text = any(string_to_array(m.value, ','))
  ) then
    raise exception 'Transición no permitida: % → %.', v_order.status, p_to_status;
  end if;
  v_is_customer := v_actor is not null and v_order.customer_id = v_actor;
  v_is_courier  := v_actor is not null and v_order.courier_id = v_actor;
  v_is_business := v_actor is not null and v_order.business_id is not null and exists (
    select 1 from public.memberships m where m.business_id = v_order.business_id and m.user_id = v_actor);
  -- Permisos por tipo de actor.
  if v_is_admin then
    v_allowed := true;
  elsif v_is_customer then
    v_allowed := (v_order.status, p_to_status) in (
      ('requested','cancelled'), ('quoted','confirmed'), ('quoted','cancelled'), ('confirmed','cancelled')
    );
  elsif v_is_courier then
    v_allowed := (v_order.status, p_to_status) in (
      ('assigned','purchasing'), ('purchasing','en_route'), ('en_route','delivered')
    );
  elsif v_is_business then
    v_allowed := (v_order.status, p_to_status) in (
      ('requested','quoted'), ('quoted','confirmed'), ('confirmed','assigned'),
      ('requested','cancelled'), ('quoted','cancelled'), ('confirmed','cancelled')
    );
  end if;
  if not v_allowed then raise exception 'El actor % no puede llevar la orden % de % a %.',
      v_actor, p_order_id, v_order.status, p_to_status; end if;
  -- La entrega exige PIN de un solo uso confirmado, salvo corrección
  -- interna del equipo (vía administrativa).
  if p_to_status = 'delivered'::public.order_status
     and v_order.status = 'en_route'::public.order_status and not v_is_admin then
    if not exists (select 1 from public.delivery_pins dp
       where dp.order_id = p_order_id and dp.consumed_at is not null) then
      raise exception 'La entrega de la orden % requiere confirmar el PIN de entrega.', p_order_id;
    end if;
  end if;
  insert into public.order_events (order_id, actor_id, from_status, to_status, evidence_path)
  values (p_order_id, v_actor, v_order.status, p_to_status, p_evidence_path);
  update public.orders o
     set status = p_to_status, updated_at = now(),
         closed_at = case when p_to_status in ('closed','cancelled','rejected','expired','refunded')
           then coalesce(o.closed_at, now()) else o.closed_at end
   where o.id = p_order_id
  returning * into v_order;
  return v_order;
end;
$$;

-- PIN de entrega: emisión y confirmación.
-- issue_delivery_pin: solo el repartidor asignado, el equipo interno o el
-- servicio pueden invocarlo.
create or replace function public.issue_delivery_pin(p_order_id uuid, p_pin text)
returns public.delivery_pins
language plpgsql security definer set search_path = public, extensions
as $$
declare
  v_order public.orders%rowtype;
  v_pin public.delivery_pins%rowtype;
  v_actor uuid := auth.uid();
  v_claims jsonb := coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb);
  v_has_claims boolean := btrim(coalesce(current_setting('request.jwt.claims', true), '')) <> '';
  v_role text := coalesce(v_claims ->> 'role', '');
  v_app_role text := coalesce(v_claims #>> '{app_metadata,role}', '');
  v_is_internal boolean := v_role = 'service_role' or v_role = 'admin' or v_app_role = 'admin' or not v_has_claims;
begin
  if p_order_id is null or p_pin is null or btrim(p_pin) = '' then raise exception 'Orden y PIN son obligatorios.'; end if;
  select * into v_order from public.orders o where o.id = p_order_id for update;
  if not found then raise exception 'La orden % no existe.', p_order_id; end if;
  if not v_is_internal and (v_actor is null or v_order.courier_id is distinct from v_actor) then raise exception 'El usuario % no puede emitir el PIN de la orden %.', v_actor, p_order_id; end if;
  insert into public.delivery_pins (order_id, pin_hash, attempts)
  values (p_order_id, extensions.crypt(p_pin, extensions.gen_salt('bf')), 0)
  on conflict (order_id) do update
    set pin_hash = excluded.pin_hash, attempts = 0, consumed_at = null, locked_at = null
  returning * into v_pin;
  return v_pin;
end;
$$;

-- confirm_delivery: valida el PIN de un solo uso; 5 intentos fallidos
-- bloquean el PIN y un PIN consumido no se reutiliza.
create or replace function public.confirm_delivery(order_id uuid, pin text)
returns public.orders
language plpgsql security definer set search_path = public, extensions
as $$
declare
  v_pin public.delivery_pins%rowtype;
  v_order public.orders%rowtype;
  v_actor uuid := auth.uid();
  v_claims jsonb := coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb);
  v_has_claims boolean := btrim(coalesce(current_setting('request.jwt.claims', true), '')) <> '';
  v_role text := coalesce(v_claims ->> 'role', '');
  v_app_role text := coalesce(v_claims #>> '{app_metadata,role}', '');
  v_is_internal boolean := v_role = 'service_role' or v_role = 'admin' or v_app_role = 'admin' or not v_has_claims;
begin
  if order_id is null or pin is null or btrim(pin) = '' then raise exception 'Debe indicar la orden y el PIN de entrega.'; end if;
  select * into v_pin from public.delivery_pins dp where dp.order_id = confirm_delivery.order_id for update;
  if not found then raise exception 'No existe PIN de entrega para la orden %.', order_id; end if;
  if v_pin.consumed_at is not null then raise exception 'El PIN de entrega de la orden % ya fue utilizado.', order_id; end if;
  if v_pin.locked_at is not null then raise exception 'El PIN de entrega de la orden % está bloqueado por intentos fallidos.', order_id; end if;
  select * into v_order from public.orders o where o.id = confirm_delivery.order_id for update;
  if not found then raise exception 'La orden % no existe.', order_id; end if;
  if v_order.status <> 'en_route'::public.order_status then raise exception 'La orden % no está en reparto (estado actual: %).', order_id, v_order.status; end if;
  if not v_is_internal and (v_actor is null or v_order.courier_id is distinct from v_actor) then raise exception 'El usuario % no está autorizado a confirmar la entrega de la orden %.', v_actor, order_id; end if;
  if extensions.crypt(pin, v_pin.pin_hash) <> v_pin.pin_hash then
    update public.delivery_pins dp
       set attempts = dp.attempts + 1,
           locked_at = case when dp.attempts + 1 >= 5 then now() else dp.locked_at end
     where dp.order_id = confirm_delivery.order_id;
    raise exception 'PIN incorrecto. El PIN se bloquea tras 5 intentos fallidos.';
  end if;
  update public.delivery_pins dp
     set consumed_at = now(), attempts = dp.attempts + 1
   where dp.order_id = confirm_delivery.order_id;
  return public.transition_order(confirm_delivery.order_id, 'delivered'::public.order_status, v_actor, 'delivery_pin');
end;
$$;

-- Publicación editorial de lugares: exige fuente documental, fecha de
-- revisión, verificación editorial y al menos un medio con permiso aprobado.
create or replace function public.publish_place(place_id uuid)
returns public.places
language plpgsql security definer set search_path = public, extensions
as $$
declare
  v_place public.places%rowtype;
  v_claims jsonb := coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb);
  v_has_claims boolean := btrim(coalesce(current_setting('request.jwt.claims', true), '')) <> '';
  v_role text := coalesce(v_claims ->> 'role', '');
  v_app_role text := coalesce(v_claims #>> '{app_metadata,role}', '');
  v_user_role text := coalesce(v_claims ->> 'user_role', '');
  v_is_editorial boolean := v_role in ('service_role','admin') or v_app_role in ('admin','editor')
    or v_user_role in ('admin','editor') or not v_has_claims;
  v_has_media boolean;
begin
  if not v_is_editorial then raise exception 'Solo el equipo editorial o el servicio puede publicar lugares.'; end if;
  select * into v_place from public.places p where p.id = publish_place.place_id for update;
  if not found then raise exception 'El lugar % no existe.', place_id; end if;
  if v_place.source_url is null or btrim(v_place.source_url) = '' then raise exception 'No se puede publicar %: falta source_url (fuente documental obligatoria).', place_id; end if;
  if v_place.reviewed_at is null then raise exception 'No se puede publicar %: falta reviewed_at (revisión editorial no registrada).', place_id; end if;
  if v_place.verification_status <> 'verified'::public.verification_status then
    raise exception 'No se puede publicar %: verification_status debe ser ''verified'' (actual: %).',
      place_id, v_place.verification_status;
  end if;
  select exists (
    select 1 from public.place_media pm
    join public.media m on m.id = pm.media_id
    where pm.place_id = publish_place.place_id and m.permission_status = 'approved'
  ) into v_has_media;
  if not v_has_media then raise exception 'No se puede publicar %: se requiere al menos un medio con permission_status = ''approved''.', place_id; end if;
  update public.places p set publication_status = 'published', published_at = now(), updated_at = now()
   where p.id = publish_place.place_id
  returning * into v_place;
  return v_place;
end;
$$;

-- Comentarios de propósito por tabla
comment on table public.profiles is 'Perfil público de cada usuario autenticado (locale y preferencias).';
comment on table public.districts is 'Distritos de la provincia de Celendín; jerarquía administrativa por parent_id.';
comment on table public.categories is 'Categorías de contenido turístico y cultural (patrimonio, naturaleza, etc.).';
comment on table public.places is 'Lugares turísticos y culturales. Contenido verificado antes de publicar.';
comment on table public.routes is 'Rutas entre lugares: traza, modo, distancia y duración verificadas.';
comment on table public.media is 'Recursos multimedia con autoría, licencia y permiso de uso.';
comment on table public.place_media is 'Relación muchos-a-muchos entre lugares y medios.';
comment on table public.festivities is 'Festividades y calendario estacional por distrito.';
comment on table public.businesses is 'Comercios de la provincia con su estado de verificación comercial.';
comment on table public.memberships is 'Roles del equipo de cada negocio (owner, manager, staff).';
comment on table public.products is 'Catálogo de productos por negocio, con precio en céntimos.';
comment on table public.promotions is 'Promociones de negocio sujetas a verificación editorial.';
comment on table public.reservations is 'Reservas de clientes por negocio.';
comment on table public.orders is 'Pedidos de comercio y delivery; el estado solo cambia por transition_order().';
comment on table public.order_items is 'Ítems de cada pedido (cantidad y precio unitario en céntimos).';
comment on table public.order_events is 'Bitácora de cambios de estado de un pedido; escritura solo por función.';
comment on table public.receipts is 'Evidencias de pago o entrega asociadas a un pedido (uso exclusivo del backend).';
comment on table public.couriers is 'Estado de verificación y liquidación de los repartidores.';
comment on table public.payouts is 'Liquidaciones periódicas por repartidor.';
comment on table public.payments is 'Pagos registrados por el backend; nunca editables desde el cliente.';
comment on table public.refunds is 'Devoluciones asociadas a un pago confirmado.';
comment on table public.favorites is 'Favoritos de lugares por usuario.';
comment on table public.business_favorites is 'Favoritos de negocios por usuario.';
comment on table public.reviews is 'Reseñas con moderación; solo las aprobadas son visibles.';
comment on table public.stamps is 'Sellos de visita con evidencia y verificación.';
comment on table public.knowledge is 'Preguntas frecuentes con respuesta editorial versionada.';
comment on table public.audit_logs is 'Traza de auditoría de acciones sensibles (solo lectura interna).';
comment on table public.route_guides is 'Guías GPX registradas por usuarios.';
comment on table public.app_meta is 'Marcadores de versión y configuración del esquema.';
comment on table public.delivery_pins is 'PIN de entrega de un solo uso almacenado como hash, con límite de intentos.';

-- =====================================================================
-- migrate:down
-- =====================================================================
drop function if exists public.publish_place(uuid);
drop function if exists public.confirm_delivery(uuid, text);
drop function if exists public.issue_delivery_pin(uuid, text);
drop function if exists public.transition_order(uuid, public.order_status, uuid, text);
drop function if exists public.search_places(text);
drop function if exists public.set_updated_at();
drop table if exists public.delivery_pins cascade; drop table if exists public.app_meta cascade;
drop table if exists public.route_guides cascade; drop table if exists public.audit_logs cascade;
drop table if exists public.knowledge cascade; drop table if exists public.stamps cascade;
drop table if exists public.reviews cascade; drop table if exists public.business_favorites cascade;
drop table if exists public.favorites cascade; drop table if exists public.refunds cascade;
drop table if exists public.payments cascade; drop table if exists public.payouts cascade;
drop table if exists public.couriers cascade; drop table if exists public.receipts cascade;
drop table if exists public.order_events cascade; drop table if exists public.order_items cascade;
drop table if exists public.orders cascade; drop table if exists public.reservations cascade;
drop table if exists public.promotions cascade; drop table if exists public.products cascade;
drop table if exists public.memberships cascade; drop table if exists public.businesses cascade;
drop table if exists public.festivities cascade; drop table if exists public.place_media cascade;
drop table if exists public.media cascade; drop table if exists public.routes cascade;
drop table if exists public.places cascade; drop table if exists public.categories cascade;
drop table if exists public.districts cascade; drop table if exists public.profiles cascade;
drop type if exists public.theme_priority cascade; drop type if exists public.moderation_state cascade;
drop type if exists public.membership_role cascade; drop type if exists public.business_status cascade;
drop type if exists public.order_status cascade; drop type if exists public.access_status cascade;
drop type if exists public.difficulty cascade; drop type if exists public.route_mode cascade;
drop type if exists public.content_status cascade; drop type if exists public.publication_status cascade;
drop type if exists public.verification_status cascade;

-- Las extensiones (postgis, pgcrypto) no se eliminan: son dependencias
-- compartidas por el proyecto Supabase.
