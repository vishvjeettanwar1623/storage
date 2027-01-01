-- Whitelist the 68 real LazyDev element IDs so arbitrary fake IDs cannot pollute component_copies.
create table if not exists public.allowed_elements (
  element_id text primary key
    check (element_id ~ '^[a-z0-9][a-z0-9-]{0,63}$')
);

alter table public.allowed_elements enable row level security;

drop policy if exists "Allow public read of allowed elements" on public.allowed_elements;
create policy "Allow public read of allowed elements"
  on public.allowed_elements
  for select
  to anon, authenticated
  using (true);

grant select on table public.allowed_elements to anon, authenticated;

insert into public.allowed_elements (element_id) values
  ('chromatic-type'),
  ('elastic-baseline'),
  ('halftone-headline'),
  ('kinetic-slice'),
  ('liquid-warp-type'),
  ('neon-flicker-type'),
  ('pixel-dissolve-type'),
  ('scanline-type'),
  ('thermal-text'),
  ('particle-name'),
  ('ink-in-water'),
  ('moving-type'),
  ('burn-through'),
  ('electric-arc'),
  ('ferrofluid'),
  ('firefly-swarm'),
  ('frosted-glass'),
  ('fusuma-layers'),
  ('ink-bleed'),
  ('magnetic-field'),
  ('mercury-ripples'),
  ('paper-tear'),
  ('quantum-wave'),
  ('red-thread'),
  ('scroll-unroll'),
  ('shatter-glass'),
  ('shoji-doors'),
  ('silk-ribbons'),
  ('sonic-rings'),
  ('stamp-press'),
  ('woodblock-print'),
  ('aurora-veil'),
  ('obsidian-waves'),
  ('plasma-lava'),
  ('rain-on-glass'),
  ('reaction-bloom'),
  ('starfield-warp'),
  ('topographic-flow'),
  ('voronoi-cells'),
  ('color-swatch-picker'),
  ('copy-snippet'),
  ('folding-fan'),
  ('hold-to-confirm'),
  ('iso-equalizer'),
  ('iso-louvers'),
  ('iso-riffle'),
  ('iso-steps'),
  ('iso-terrain'),
  ('magnetic-button'),
  ('otp-input'),
  ('paper-lanterns'),
  ('peel-corner'),
  ('radial-dock'),
  ('range-slider'),
  ('rating-stars'),
  ('segmented-tabs'),
  ('spotlight-card'),
  ('work-constellation'),
  ('activity-feed'),
  ('command-palette'),
  ('consent-bar'),
  ('file-dropzone'),
  ('faq-accordion'),
  ('kanban-board'),
  ('metric-ticker'),
  ('pricing-toggle'),
  ('testimonial-deck'),
  ('toast-stack'),
  ('cyber-grid-horizon'),
  ('fluid-marbling'),
  ('crystal-facets'),
  ('neon-tunnel'),
  ('liquid-gold'),
  ('warp-portal'),
  ('hologram-foil'),
  ('smoke-plume'),
  ('fractal-mandala'),
  ('crt-matrix'),
  ('ocean-swell'),
  ('stained-glass'),
  ('nebula-cloud'),
  ('moire-interference'),
  ('soap-bubble'),
  ('radar-sweep'),
  ('swipe-cards'),
  ('spotlight-bento'),
  ('step-wizard'),
  ('morphing-pill'),
  ('notification-bell'),
  ('image-compare'),
  ('keyboard-shortcuts'),
  ('avatar-stack'),
  ('credit-card-tilt'),
  ('floating-menu'),
  ('progress-rings'),
  ('chromatic-lens'),
  ('audio-orb'),
  ('metaball-drop'),
  ('gravity-well'),
  ('aurora-mesh-css'),
  ('retro-grid-drift'),
  ('dot-wave-field'),
  ('prism-beams'),
  ('paper-confetti'),
  ('ripple-rings-bg'),
  ('diagonal-stripes'),
  ('star-drift-css')
on conflict (element_id) do nothing;

-- Remove any existing rows that are not real element IDs before enforcing whitelist.
delete from public.component_copies
where element_id not in (select element_id from public.allowed_elements);

-- Replace increment_copy to enforce the whitelist in addition to format validation.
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

  if not exists (
    select 1 from public.allowed_elements where element_id = target_id
  ) then
    raise exception 'Unknown element id' using errcode = '22023';
  end if;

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
