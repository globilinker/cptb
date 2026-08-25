drop policy if exists "public can submit join applications" on public.join_applications;

create policy "public can submit partner applications"
on public.join_applications
for insert
to anon, authenticated
with check (
  consent_given = true
  and status = 'new'
  and application_type = 'partner'
  and preferred_language in ('fr', 'en', 'ru')
);

comment on policy "public can submit partner applications" on public.join_applications is
  'The public website accepts partnership and sponsorship proposals only.';
