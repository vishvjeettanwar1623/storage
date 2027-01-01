-- Initial LazyDev analytics schema (apply before 001 and 002 migrations).
create table if not exists public.site_stats (
  id integer primary key check (id = 1),
  visits bigint not null default 0,
  updated_at timestamptz not null default now()
);

insert into public.site_stats (id, visits)
values (1, 0)
on conflict (id) do nothing;

create table if not exists public.component_copies (
  element_id text primary key,
  copies bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.site_stats enable row level security;
alter table public.component_copies enable row level security;

drop policy if exists "Allow public read of site stats" on public.site_stats;
create policy "Allow public read of site stats"
  on public.site_stats
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read of component copies" on public.component_copies;
create policy "Allow public read of component copies"
  on public.component_copies
  for select
  to anon, authenticated
  using (true);

grant select on table public.site_stats to anon, authenticated;
grant select on table public.component_copies to anon, authenticated;

create or replace function public.increment_visit()
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_count bigint;
begin
  insert into public.site_stats (id, visits, updated_at)
  values (1, 1, now())
  on conflict (id)
  do update set visits = public.site_stats.visits + 1, updated_at = now()
  returning visits into new_count;

  return new_count;
end;
$$;

revoke execute on function public.increment_visit() from public;
grant execute on function public.increment_visit() to anon, authenticated;

create or replace function public.increment_copy(target_id text)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_count bigint;
begin
  insert into public.component_copies (element_id, copies, updated_at)
  values (target_id, 1, now())
  on conflict (element_id)
  do update set copies = public.component_copies.copies + 1, updated_at = now()
  returning copies into new_count;

  return new_count;
end;
$$;

revoke execute on function public.increment_copy(text) from public;
grant execute on function public.increment_copy(text) to anon, authenticated;
