create extension if not exists pgcrypto;

create table if not exists public.join_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text check (email is null or char_length(email) <= 254),
  phone text not null check (char_length(phone) between 7 and 30),
  location text not null check (char_length(location) between 2 and 120),
  age_group text check (age_group is null or age_group in ('under_18', '18_24', '25_34', '35_plus')),
  application_type text not null check (application_type in ('participant', 'volunteer', 'coach', 'partner', 'sponsor')),
  interest_area text not null check (interest_area in ('education', 'technology', 'entrepreneurship', 'arts', 'sports', 'other')),
  motivation text not null check (char_length(motivation) between 20 and 1500),
  preferred_language text not null check (preferred_language in ('fr', 'en', 'ru')),
  consent_given boolean not null check (consent_given = true),
  application_details jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new', 'reviewing', 'accepted', 'declined', 'archived'))
);

alter table public.join_applications enable row level security;

revoke all on table public.join_applications from anon, authenticated;
grant insert on table public.join_applications to anon, authenticated;

drop policy if exists "public can submit join applications" on public.join_applications;
create policy "public can submit join applications"
on public.join_applications
for insert
to anon, authenticated
with check (
  consent_given = true
  and status = 'new'
  and preferred_language in ('fr', 'en', 'ru')
);

comment on table public.join_applications is
  'Applications submitted through the public CPTB Join form. Public roles can insert but cannot read or modify records.';
