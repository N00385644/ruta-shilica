-- =====================================================================
-- Ruta Shilica · Row Level Security
-- Migración: 0002_rls_policies.sql
--
-- Principios:
--   · Deny-by-default: toda tabla activa RLS y solo existe acceso donde
--     hay una política explícita.
--   · El contenido publicado además debe estar verificado
--     (publication_status + verification_status).
--   · Las mutaciones sensibles (estado de pedido, PIN de entrega,
--     publicación editorial) pasan por funciones SECURITY DEFINER con
--     search_path fijo y sin permiso EXECUTE para `public`.
--   · El cliente nunca escribe en pagos, devoluciones, recibos, auditoría
--     ni PIN: son datos de backend (service_role).
-- =====================================================================
-- migrate:up
-- =====================================================================

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

-- ---------------------------------------------------------------------
-- Funciones auxiliares (esquema private)
-- ---------------------------------------------------------------------
create or replace function private.jwt_role()
returns text
language sql
stable
set search_path = private, public, extensions
as $$
  select coalesce(auth.jwt() ->> 'role', '');
$$;

create or replace function private.jwt_email()
returns text
language sql
stable
set search_path = private, public, extensions
as $$
  select coalesce(auth.jwt() ->> 'email', '');
$$;

-- Administrador: rol de servicio o rol administrativo en los claims.
create or replace function private.is_admin()
returns boolean
language sql
stable
set search_path = private, public, extensions
as $$
  select coalesce(
    private.jwt_role() = 'admin'
    or auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    or auth.jwt() -> 'user_role' = 'admin',
    false
  );
$$;

-- Editor: puede revisar y publicar contenido editorial.
create or replace function private.is_editor()
returns boolean
language sql
stable
set search_path = private, public, extensions
as $$
  select coalesce(
    private.is_admin()
    or auth.jwt() -> 'app_metadata' ->> 'role' in ('editor','admin')
    or auth.jwt() -> 'user_role' in ('editor','admin'),
    false
  );
$$;

-- Membresía del usuario actual en un negocio. SECURITY DEFINER para
-- consultar memberships sin disparar recursión de políticas.
create or replace function private.has_business_role(business_id uuid, allowed public.membership_role[])
returns boolean
language sql
stable
security definer
set search_path = private, public, extensions
as $$
  select exists (
    select 1
    from public.memberships m
    where m.business_id = has_business_role.business_id
      and m.user_id = auth.uid()
      and m.role = any(has_business_role.allowed)
  );
$$;

-- El usuario actual participa de la orden como cliente, repartidor o
-- miembro del negocio. SECURITY DEFINER para evitar recursión con orders.
create or replace function private.is_order_actor(order_id uuid)
returns boolean
language sql
stable
security definer
set search_path = private, public, extensions
as $$
  select exists (
    select 1
    from public.orders o
    where o.id = is_order_actor.order_id
      and (
        o.customer_id = auth.uid()
        or o.courier_id = auth.uid()
        or (
          o.business_id is not null
          and private.has_business_role(
            o.business_id,
            array['owner','manager','staff']::public.membership_role[]
          )
        )
      )
  );
$$;

revoke execute on function private.jwt_role() from public;
revoke execute on function private.jwt_email() from public;
revoke execute on function private.is_admin() from public;
revoke execute on function private.is_editor() from public;
revoke execute on function private.has_business_role(uuid, public.membership_role[]) from public;
revoke execute on function private.is_order_actor(uuid) from public;
grant execute on function private.jwt_role() to authenticated, service_role;
grant execute on function private.jwt_email() to authenticated, service_role;
grant execute on function private.is_admin() to authenticated, service_role;
grant execute on function private.is_editor() to authenticated, service_role;
grant execute on function private.has_business_role(uuid, public.membership_role[]) to authenticated, service_role;
grant execute on function private.is_order_actor(uuid) to authenticated, service_role;

-- ---------------------------------------------------------------------
-- Activación de RLS en todas las tablas
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.districts enable row level security;
alter table public.categories enable row level security;
alter table public.places enable row level security;
alter table public.routes enable row level security;
alter table public.media enable row level security;
alter table public.place_media enable row level security;
alter table public.festivities enable row level security;
alter table public.businesses enable row level security;
alter table public.memberships enable row level security;
alter table public.products enable row level security;
alter table public.promotions enable row level security;
alter table public.reservations enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_events enable row level security;
alter table public.receipts enable row level security;
alter table public.couriers enable row level security;
alter table public.payouts enable row level security;
alter table public.payments enable row level security;
alter table public.refunds enable row level security;
alter table public.favorites enable row level security;
alter table public.business_favorites enable row level security;
alter table public.reviews enable row level security;
alter table public.stamps enable row level security;
alter table public.knowledge enable row level security;
alter table public.audit_logs enable row level security;
alter table public.route_guides enable row level security;
alter table public.app_meta enable row level security;
alter table public.delivery_pins enable row level security;

-- ---------------------------------------------------------------------
-- Perfiles: cada usuario solo ve y edita su propia fila
-- ---------------------------------------------------------------------
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = auth.uid());

create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (id = auth.uid());

create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- ---------------------------------------------------------------------
-- Catálogo editorial: lectura pública solo de contenido publicado
-- ---------------------------------------------------------------------
create policy "districts_public_read" on public.districts
  for select to anon, authenticated using (status = 'published');

create policy "categories_public_read" on public.categories
  for select to anon, authenticated using (status = 'published');

create policy "places_public_read" on public.places
  for select to anon, authenticated
  using (publication_status = 'published' and verification_status = 'verified');

create policy "routes_public_read" on public.routes
  for select to anon, authenticated
  using (status = 'published' and verified_at is not null);

create policy "media_public_read" on public.media
  for select to anon, authenticated using (permission_status = 'approved');

create policy "place_media_public_read" on public.place_media
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.places p
      where p.id = public.place_media.place_id
        and p.publication_status = 'published'
        and p.verification_status = 'verified'
    )
    and exists (
      select 1 from public.media m
      where m.id = public.place_media.media_id
        and m.permission_status = 'approved'
    )
  );

create policy "festivities_public_read" on public.festivities
  for select to anon, authenticated using (publication_status = 'published');

create policy "knowledge_public_read" on public.knowledge
  for select to anon, authenticated using (publication_status = 'published');

-- ---------------------------------------------------------------------
-- Equipo editorial: gestión del contenido catalogado
-- ---------------------------------------------------------------------
create policy "districts_editor_write" on public.districts
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

create policy "categories_editor_write" on public.categories
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

create policy "places_editor_write" on public.places
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

create policy "routes_editor_write" on public.routes
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

create policy "media_editor_write" on public.media
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

create policy "place_media_editor_write" on public.place_media
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

create policy "festivities_editor_write" on public.festivities
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

create policy "knowledge_editor_write" on public.knowledge
  for all to authenticated using (private.is_editor()) with check (private.is_editor());

-- ---------------------------------------------------------------------
-- Comercios
-- Nota: RLS no permite ocultar columnas. Para la proyección pública de
-- negocios se recomienda una vista `business_public` que exponga solo
-- campos no sensibles (sin email, teléfono ni dirección exacta).
-- ---------------------------------------------------------------------
create policy "businesses_public_read" on public.businesses
  for select to anon, authenticated using (status = 'active');

create policy "businesses_staff_read" on public.businesses
  for select to authenticated
  using (private.has_business_role(id, array['owner','manager','staff']::public.membership_role[]));

create policy "businesses_owner_insert" on public.businesses
  for insert to authenticated with check (owner_id = auth.uid());

create policy "businesses_owner_update" on public.businesses
  for update to authenticated
  using (private.has_business_role(id, array['owner','manager']::public.membership_role[]))
  with check (private.has_business_role(id, array['owner','manager']::public.membership_role[]));

create policy "memberships_select_own" on public.memberships
  for select to authenticated
  using (
    user_id = auth.uid()
    or private.has_business_role(business_id, array['owner','manager']::public.membership_role[])
  );

create policy "memberships_owner_write" on public.memberships
  for all to authenticated
  using (
    private.has_business_role(business_id, array['owner']::public.membership_role[])
    or exists (
      select 1 from public.businesses b
      where b.id = public.memberships.business_id and b.owner_id = auth.uid()
    )
  )
  with check (
    private.has_business_role(business_id, array['owner']::public.membership_role[])
    or exists (
      select 1 from public.businesses b
      where b.id = public.memberships.business_id and b.owner_id = auth.uid()
    )
  );

create policy "products_public_read" on public.products
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = public.products.business_id and b.status = 'active'
    )
  );

create policy "products_business_write" on public.products
  for all to authenticated
  using (private.has_business_role(business_id, array['owner','manager','staff']::public.membership_role[]))
  with check (private.has_business_role(business_id, array['owner','manager','staff']::public.membership_role[]));

create policy "promotions_public_read" on public.promotions
  for select to anon, authenticated
  using (publication_status = 'published' and verification_status = 'verified');

create policy "promotions_business_write" on public.promotions
  for all to authenticated
  using (private.has_business_role(business_id, array['owner','manager']::public.membership_role[]))
  with check (private.has_business_role(business_id, array['owner','manager']::public.membership_role[]));

-- ---------------------------------------------------------------------
-- Reservas
-- ---------------------------------------------------------------------
create policy "reservations_customer_select" on public.reservations
  for select to authenticated using (user_id = auth.uid());

create policy "reservations_business_select" on public.reservations
  for select to authenticated
  using (private.has_business_role(business_id, array['owner','manager','staff']::public.membership_role[]));

create policy "reservations_customer_insert" on public.reservations
  for insert to authenticated with check (user_id = auth.uid() and status = 'requested');

create policy "reservations_business_update" on public.reservations
  for update to authenticated
  using (private.has_business_role(business_id, array['owner','manager','staff']::public.membership_role[]))
  with check (private.has_business_role(business_id, array['owner','manager','staff']::public.membership_role[]));

-- ---------------------------------------------------------------------
-- Pedidos
-- No hay política de UPDATE: el estado solo puede cambiar mediante
-- public.transition_order() (SECURITY DEFINER), que valida la transición,
-- el actor y deja traza en order_events.
-- ---------------------------------------------------------------------
create policy "orders_customer_select" on public.orders
  for select to authenticated using (customer_id = auth.uid());

create policy "orders_courier_select" on public.orders
  for select to authenticated using (courier_id = auth.uid());

create policy "orders_business_select" on public.orders
  for select to authenticated
  using (
    business_id is not null
    and private.has_business_role(business_id, array['owner','manager','staff']::public.membership_role[])
  );

create policy "orders_customer_insert" on public.orders
  for insert to authenticated with check (customer_id = auth.uid() and status = 'requested');

create policy "order_items_visible" on public.order_items
  for select to authenticated using (private.is_order_actor(order_id));

create policy "order_items_customer_insert" on public.order_items
  for insert to authenticated
  with check (
    exists (
      select 1 from public.orders o
      where o.id = public.order_items.order_id
        and o.customer_id = auth.uid()
        and o.status = 'requested'
    )
  );

-- order_events: solo lectura para los actores del pedido; la escritura
-- ocurre únicamente dentro de transition_order() (SECURITY DEFINER).
create policy "order_events_visible" on public.order_events
  for select to authenticated using (private.is_order_actor(order_id));

-- ---------------------------------------------------------------------
-- Datos de backend (sin políticas de cliente)
-- receipts, payments, refunds y delivery_pins son de uso exclusivo del
-- backend con la clave service_role; con RLS activo cualquier cliente
-- (incluido `authenticated`) obtiene cero filas y ninguna escritura.
-- ---------------------------------------------------------------------
create policy "couriers_own_select" on public.couriers
  for select to authenticated using (user_id = auth.uid());

create policy "couriers_admin_write" on public.couriers
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

create policy "payouts_courier_select" on public.payouts
  for select to authenticated
  using (
    exists (
      select 1 from public.couriers c
      where c.user_id = auth.uid() and c.user_id = public.payouts.courier_id
    )
  );

create policy "payouts_admin_write" on public.payouts
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

-- ---------------------------------------------------------------------
-- Comunidad: favoritos, reseñas, sellos y guías
-- ---------------------------------------------------------------------
create policy "favorites_select_own" on public.favorites
  for select to authenticated using (user_id = auth.uid());

create policy "favorites_insert_own" on public.favorites
  for insert to authenticated with check (user_id = auth.uid());

create policy "favorites_delete_own" on public.favorites
  for delete to authenticated using (user_id = auth.uid());

create policy "business_favorites_select_own" on public.business_favorites
  for select to authenticated using (user_id = auth.uid());

create policy "business_favorites_insert_own" on public.business_favorites
  for insert to authenticated with check (user_id = auth.uid());

create policy "business_favorites_delete_own" on public.business_favorites
  for delete to authenticated using (user_id = auth.uid());

-- Reseñas: no son públicas para anónimos. Un usuario autenticado inserta
-- las suyas y solo ve las aprobadas o las propias; puede editar o borrar
-- mientras siguen pendientes de moderación.
create policy "reviews_select_approved_or_own" on public.reviews
  for select to authenticated
  using (moderation_state = 'approved' or user_id = auth.uid());

create policy "reviews_insert_own" on public.reviews
  for insert to authenticated with check (user_id = auth.uid());

create policy "reviews_update_own_pending" on public.reviews
  for update to authenticated
  using (user_id = auth.uid() and moderation_state = 'pending')
  with check (user_id = auth.uid() and moderation_state = 'pending');

create policy "reviews_delete_own_pending" on public.reviews
  for delete to authenticated
  using (user_id = auth.uid() and moderation_state = 'pending');

create policy "reviews_moderator_write" on public.reviews
  for update to authenticated using (private.is_editor()) with check (private.is_editor());

-- Sellos: privados por usuario; el registro se verifica después en backend.
create policy "stamps_select_own" on public.stamps
  for select to authenticated using (user_id = auth.uid());

create policy "stamps_insert_own" on public.stamps
  for insert to authenticated with check (user_id = auth.uid());

create policy "stamps_update_own_unverified" on public.stamps
  for update to authenticated
  using (user_id = auth.uid() and verified_at is null)
  with check (user_id = auth.uid() and verified_at is null);

create policy "stamps_delete_own_unverified" on public.stamps
  for delete to authenticated using (user_id = auth.uid() and verified_at is null);

create policy "route_guides_own_all" on public.route_guides
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------------
-- Auditoría y metadatos
-- audit_logs: solo lectura administrativa. La escritura queda reservada a
-- funciones SECURITY DEFINER (por ejemplo, los eventos de pedido).
-- ---------------------------------------------------------------------
create policy "audit_logs_admin_select" on public.audit_logs
  for select to authenticated using (private.is_admin());

create policy "app_meta_public_read" on public.app_meta
  for select to anon, authenticated using (true);

create policy "app_meta_admin_write" on public.app_meta
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

-- ---------------------------------------------------------------------
-- Permisos de ejecución de funciones
-- ---------------------------------------------------------------------
alter function public.transition_order(uuid, public.order_status, uuid, text)
  set search_path = public, extensions;
revoke execute on function public.transition_order(uuid, public.order_status, uuid, text) from public;
grant execute on function public.transition_order(uuid, public.order_status, uuid, text) to authenticated, service_role;

alter function public.confirm_delivery(uuid, text)
  set search_path = public, extensions;
revoke execute on function public.confirm_delivery(uuid, text) from public;
grant execute on function public.confirm_delivery(uuid, text) to authenticated, service_role;

alter function public.publish_place(uuid)
  set search_path = public, extensions;
revoke execute on function public.publish_place(uuid) from public;
grant execute on function public.publish_place(uuid) to authenticated, service_role;

alter function public.issue_delivery_pin(uuid, text)
  set search_path = public, extensions;
revoke execute on function public.issue_delivery_pin(uuid, text) from public;
grant execute on function public.issue_delivery_pin(uuid, text) to authenticated, service_role;

-- search_places es de consulta pública: se restringe a anon/authenticated.
revoke execute on function public.search_places(text) from public;
grant execute on function public.search_places(text) to anon, authenticated, service_role;

revoke execute on function public.set_updated_at() from public;

-- ---------------------------------------------------------------------
-- Matriz de pruebas RLS (con usuarios de prueba reales)
--
-- anon              → places/rutas/medios/festividades/knowledge solo si
--                     están publicados (y verificados); negocios solo
--                     'active'; 0 filas en pedidos, reservas, favoritos,
--                     reseñas, sellos, pagos, devoluciones, recibos, auditoría.
-- cliente           → sus propias órdenes, reservas, favoritos y sellos;
--                     pedidos de otros clientes: 0 filas.
-- repartidor        → solo las órdenes con courier_id = auth.uid().
-- staff de negocio  → pedidos y reservas de su negocio; el resto, 0 filas.
-- owner/manager     → lo anterior + gestión del negocio, catálogo y members.
-- editor/admin      → catálogo editorial completo; pedidos según actor.
-- service_role      → todo, incluidos pagos, devoluciones, recibos y auditoría.
--
-- Casos mínimos a verificar en cada rol:
--   1. anon: SELECT de places con verification_status='draft' devuelve 0 filas.
--   2. anon: INSERT en cualquier tabla falla por falta de política.
--   3. cliente A: SELECT de orders de cliente B devuelve 0 filas.
--   4. cliente A: UPDATE de orders falla (sin política de UPDATE); la misma
--      transición vía transition_order() sí funciona y deja order_events.
--   5. repartidor: confirm_delivery() con PIN incorrecto incrementa intentos
--      y bloquea al quinto; con PIN correcto marca la orden 'delivered'.
--   6. negocio: solo ve y actualiza las reservas y pedidos de su negocio.
--   7. reseña propia en estado 'pending' editable y borrable; una aprobada
--      ya no se puede editar ni borrar por su autor.
--   8. pagos, devoluciones, recibos, auditoría y PIN: 0 filas para todo
--      cliente; solo service_role accede.
--   9. editor: publish_place() falla sin source_url, reviewed_at,
--      verification_status='verified' o medio aprobado.
-- =====================================================================

-- =====================================================================
-- migrate:down
-- =====================================================================
drop policy if exists "app_meta_admin_write" on public.app_meta; drop policy if exists "app_meta_public_read" on public.app_meta;
drop policy if exists "audit_logs_admin_select" on public.audit_logs; drop policy if exists "route_guides_own_all" on public.route_guides;
drop policy if exists "stamps_delete_own_unverified" on public.stamps; drop policy if exists "stamps_update_own_unverified" on public.stamps;
drop policy if exists "stamps_insert_own" on public.stamps; drop policy if exists "stamps_select_own" on public.stamps;
drop policy if exists "reviews_moderator_write" on public.reviews; drop policy if exists "reviews_delete_own_pending" on public.reviews;
drop policy if exists "reviews_update_own_pending" on public.reviews; drop policy if exists "reviews_insert_own" on public.reviews;
drop policy if exists "reviews_select_approved_or_own" on public.reviews; drop policy if exists "business_favorites_delete_own" on public.business_favorites;
drop policy if exists "business_favorites_insert_own" on public.business_favorites; drop policy if exists "business_favorites_select_own" on public.business_favorites;
drop policy if exists "favorites_delete_own" on public.favorites; drop policy if exists "favorites_insert_own" on public.favorites;
drop policy if exists "favorites_select_own" on public.favorites; drop policy if exists "payouts_admin_write" on public.payouts;
drop policy if exists "payouts_courier_select" on public.payouts; drop policy if exists "couriers_admin_write" on public.couriers;
drop policy if exists "couriers_own_select" on public.couriers; drop policy if exists "order_events_visible" on public.order_events;
drop policy if exists "order_items_customer_insert" on public.order_items; drop policy if exists "order_items_visible" on public.order_items;
drop policy if exists "orders_customer_insert" on public.orders; drop policy if exists "orders_business_select" on public.orders;
drop policy if exists "orders_courier_select" on public.orders; drop policy if exists "orders_customer_select" on public.orders;
drop policy if exists "reservations_business_update" on public.reservations; drop policy if exists "reservations_customer_insert" on public.reservations;
drop policy if exists "reservations_business_select" on public.reservations; drop policy if exists "reservations_customer_select" on public.reservations;
drop policy if exists "promotions_business_write" on public.promotions; drop policy if exists "promotions_public_read" on public.promotions;
drop policy if exists "products_business_write" on public.products; drop policy if exists "products_public_read" on public.products;
drop policy if exists "memberships_owner_write" on public.memberships; drop policy if exists "memberships_select_own" on public.memberships;
drop policy if exists "businesses_owner_update" on public.businesses; drop policy if exists "businesses_owner_insert" on public.businesses;
drop policy if exists "businesses_staff_read" on public.businesses; drop policy if exists "businesses_public_read" on public.businesses;
drop policy if exists "knowledge_editor_write" on public.knowledge; drop policy if exists "knowledge_public_read" on public.knowledge;
drop policy if exists "festivities_editor_write" on public.festivities; drop policy if exists "festivities_public_read" on public.festivities;
drop policy if exists "place_media_editor_write" on public.place_media; drop policy if exists "place_media_public_read" on public.place_media;
drop policy if exists "media_editor_write" on public.media; drop policy if exists "media_public_read" on public.media;
drop policy if exists "routes_editor_write" on public.routes; drop policy if exists "routes_public_read" on public.routes;
drop policy if exists "places_editor_write" on public.places; drop policy if exists "places_public_read" on public.places;
drop policy if exists "categories_editor_write" on public.categories; drop policy if exists "categories_public_read" on public.categories;
drop policy if exists "districts_editor_write" on public.districts; drop policy if exists "districts_public_read" on public.districts;
drop policy if exists "profiles_update_own" on public.profiles; drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_select_own" on public.profiles;

drop function if exists private.is_order_actor(uuid);
drop function if exists private.has_business_role(uuid, public.membership_role[]);
drop function if exists private.is_editor();
drop function if exists private.is_admin();
drop function if exists private.jwt_email();
drop function if exists private.jwt_role();

drop schema if exists private cascade;
