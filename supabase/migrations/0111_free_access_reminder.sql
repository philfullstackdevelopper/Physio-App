-- 0111 — Rappel « votre accès offert continue jusqu'au 31 mars »
-- (Philippe, 2026-12-29 : les premiers patients gardent leur accès gratuit, et
-- reçoivent un e-mail fin janvier leur expliquant la suite).
--
-- En clair :
--   • une petite liste privée note à quel patient l'e-mail est déjà parti, pour
--     ne jamais l'envoyer deux fois. Seul le serveur la lit et l'écrit ; ni les
--     kinés, ni les patients, ni l'API ne la voient (schéma « internal ») ;
--   • une fonction donne au serveur les patients concernés : accès offert encore
--     actif, conditions acceptées, kiné approuvé, jamais abonné, hors comptes
--     de test ;
--   • deux fonctions notent l'envoi, ou l'effacent s'il a échoué.
-- Aucune règle d'accès existante n'est modifiée, aucune donnée n'est changée.

begin;

create table if not exists internal.free_access_reminders (
  patient_id uuid primary key references public.app_users (app_id) on delete cascade,
  sent_at timestamptz not null default now()
);

alter table internal.free_access_reminders enable row level security;
alter table internal.free_access_reminders force row level security;

-- Règle d'accès : seulement pendant une des fonctions ci-dessous.
drop policy if exists free_access_reminders_server_only on internal.free_access_reminders;
create policy free_access_reminders_server_only on internal.free_access_reminders
  for all to public
  using (current_setting('app.admin_bypass', true) = 'free_access_reminders')
  with check (current_setting('app.admin_bypass', true) = 'free_access_reminders');

create or replace function internal.free_access_reminder_candidates()
returns table (
  out_patient_id uuid, out_email text, out_full_name text,
  out_trial_ends_at timestamptz, out_country text, out_review_price_cents integer
)
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  v_ids uuid[];
begin
  perform set_config('app.admin_bypass', 'admin_read', true);
  select coalesce(array_agg(p.id), '{}') into v_ids
  from public.patients p
  join public.instructors i on i.id = p.instructor_id and i.status = 'approved'
  where p.terms_accepted_at is not null
    and coalesce(p.email, '') <> ''
    and p.trial_ends_at > now()
    and not exists (select 1 from public.subscriptions s where s.user_id = p.id);

  perform set_config('app.admin_bypass', 'test_accounts', true);
  select coalesce(array_agg(x.id), '{}') into v_ids
  from unnest(v_ids) as x(id)
  where not exists (select 1 from internal.test_accounts t where t.app_id = x.id);

  perform set_config('app.admin_bypass', 'free_access_reminders', true);
  select coalesce(array_agg(x.id), '{}') into v_ids
  from unnest(v_ids) as x(id)
  where not exists (select 1 from internal.free_access_reminders r where r.patient_id = x.id);

  perform set_config('app.admin_bypass', 'admin_read', true);
  return query
    select p.id, p.email::text, p.full_name::text, p.trial_ends_at, i.country::text, i.review_price_cents::integer
    from public.patients p
    join public.instructors i on i.id = p.instructor_id
    where p.id = any (v_ids);
  perform set_config('app.admin_bypass', '', true);
end;
$$;

create or replace function internal.claim_free_access_reminder(p_patient_id uuid)
returns boolean
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  v_ok boolean;
begin
  perform set_config('app.admin_bypass', 'test_accounts', true);
  if exists (select 1 from internal.test_accounts t where t.app_id = p_patient_id) then
    perform set_config('app.admin_bypass', '', true);
    return false;
  end if;
  perform set_config('app.admin_bypass', 'free_access_reminders', true);
  insert into internal.free_access_reminders (patient_id) values (p_patient_id)
  on conflict (patient_id) do nothing;
  v_ok := found;
  perform set_config('app.admin_bypass', '', true);
  return v_ok;
end;
$$;

create or replace function internal.release_free_access_reminder(p_patient_id uuid)
returns void
language plpgsql security definer set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'free_access_reminders', true);
  delete from internal.free_access_reminders where patient_id = p_patient_id;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

commit;
