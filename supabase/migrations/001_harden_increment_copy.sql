-- Harden increment_copy to reject invalid element IDs and prevent table pollution
create or replace function public.increment_copy(target_id text)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_count bigint;
begin
  if target_id is null or target_id !~ '^[a-z0-9][a-z0-9-]{0,63}$' then
    raise exception 'Invalid element id' using errcode = '22023';
  end if;

  insert into public.component_copies (element_id, copies, updated_at)
  values (target_id, 1, now())
  on conflict (element_id)
  do update set copies = public.component_copies.copies + 1, updated_at = now()
  returning copies into new_count;

  return new_count;
end;
$$;

grant execute on function public.increment_copy(text) to anon, authenticated;
