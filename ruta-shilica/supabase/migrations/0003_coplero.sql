-- =====================================================================
-- Ruta Shilica · Coplero · 0003_coplero.sql
-- Envíos sin cuenta, moderación editorial y límite temporal anti-spam.
-- =====================================================================
-- migrate:up

create table public.coplas (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(btrim(body)) between 10 and 400),
  author_name text check (
    author_name is null or char_length(btrim(author_name)) between 1 and 32
  ),
  moderation_state public.moderation_state not null default 'pending',
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  check (
    (moderation_state = 'pending' and reviewed_at is null)
    or (moderation_state in ('approved', 'rejected') and reviewed_at is not null)
  )
);

create index coplas_publication_idx
  on public.coplas (moderation_state, reviewed_at desc nulls last);
create index coplas_pending_idx
  on public.coplas (submitted_at)
  where moderation_state = 'pending';

alter table public.coplas enable row level security;

revoke all on public.coplas from public, anon, authenticated;
grant select on public.coplas to anon, authenticated;
grant update (moderation_state, reviewed_at) on public.coplas to authenticated;
grant all on public.coplas to service_role;

create policy "coplas_public_read_approved" on public.coplas
  for select to anon, authenticated
  using (moderation_state = 'approved');

create policy "coplas_editor_read_pending" on public.coplas
  for select to authenticated
  using (private.is_editor());

create policy "coplas_editor_review_pending" on public.coplas
  for update to authenticated
  using (private.is_editor() and moderation_state = 'pending')
  with check (
    private.is_editor()
    and moderation_state in ('approved', 'rejected')
    and reviewed_at is not null
  );

create table public.copla_rate_limits (
  address_hash text primary key check (char_length(address_hash) = 64),
  window_started_at timestamptz not null,
  submission_count integer not null check (submission_count > 0)
);

alter table public.copla_rate_limits enable row level security;
revoke all on public.copla_rate_limits from public, anon, authenticated;
grant all on public.copla_rate_limits to service_role;

create or replace function public.consume_copla_rate_limit(
  p_address_hash text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_now timestamptz := now();
  v_count integer;
begin
  if char_length(p_address_hash) <> 64 or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'Parámetros de límite inválidos.';
  end if;

  delete from public.copla_rate_limits
  where window_started_at <= v_now - make_interval(secs => p_window_seconds);

  insert into public.copla_rate_limits as current_limit (
    address_hash,
    window_started_at,
    submission_count
  )
  values (p_address_hash, v_now, 1)
  on conflict (address_hash) do update
  set
    window_started_at = case
      when current_limit.window_started_at <= v_now - make_interval(secs => p_window_seconds)
        then v_now
      else current_limit.window_started_at
    end,
    submission_count = case
      when current_limit.window_started_at <= v_now - make_interval(secs => p_window_seconds)
        then 1
      else current_limit.submission_count + 1
    end
  returning submission_count into v_count;

  return v_count <= p_limit;
end;
$$;

revoke all on function public.consume_copla_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_copla_rate_limit(text, integer, integer)
  to service_role;

-- migrate:down
drop function if exists public.consume_copla_rate_limit(text, integer, integer);
drop table if exists public.copla_rate_limits;
drop table if exists public.coplas;
