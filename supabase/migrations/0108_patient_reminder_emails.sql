-- =============================================================================
-- EasyPhysio — Migration 0108 : rappels par e-mail aux patients
--
-- APPLIQUÉE sur Scalingo le 2026-12-28 (accord de Philippe, essai à blanc avant).
-- Commande utilisée :
--   node scripts/migrate.mjs --only 0108_patient_reminder_emails.sql
-- Rejouable sans risque (if not exists / create or replace / drop policy if exists).
--
-- BUT : le soir, un e-mail court et neutre « votre séance vous attend » au
-- patient à qui il reste une séance à faire cette semaine. Au plus 2 par
-- semaine, jamais deux jours de suite, et un lien d'arrêt dans chaque e-mail.
--
-- CE QUE ÇA CHANGE POUR L'ISOLATION DES DONNÉES, EN CLAIR :
--   * une nouvelle table `internal.patient_reminder_emails` (date du dernier
--     rappel, nombre cette semaine, date d'arrêt) : ni les kinés, ni les
--     patients, ni l'API ne peuvent la lire. Seul le serveur l'utilise.
--   * deux règles de LECTURE en plus, utilisables seulement par la fonction du
--     rappel, côté serveur : sur `workouts` (combien de fois par semaine) et sur
--     `patient_profiles` (le consentement santé a-t-il été donné). Aucun kiné ni
--     patient ne voit une ligne de plus qu'avant.
--   * la fonction ne sort aucune donnée de santé : ni pathologie, ni exercice,
--     ni douleur, ni nom de séance.
-- =============================================================================

begin;

create table if not exists internal.patient_reminder_emails (
  patient_id     uuid primary key references public.app_users (app_id) on delete cascade,
  last_sent_at   timestamptz,
  week_start     date,
  sent_this_week integer not null default 0,
  stopped_at     timestamptz
);

alter table internal.patient_reminder_emails enable row level security;
alter table internal.patient_reminder_emails force row level security;

drop policy if exists patient_reminder_emails_server_only on internal.patient_reminder_emails;
create policy patient_reminder_emails_server_only on internal.patient_reminder_emails
  for all to public
  using (current_setting('app.admin_bypass', true) = 'patient_reminders')
  with check (current_setting('app.admin_bypass', true) = 'patient_reminders');

drop policy if exists workouts_select_patient_reminders on public.workouts;
create policy workouts_select_patient_reminders on public.workouts
  for select to public
  using (current_setting('app.admin_bypass', true) = 'patient_reminders');

drop policy if exists patient_profiles_select_patient_reminders on public.patient_profiles;
create policy patient_profiles_select_patient_reminders on public.patient_profiles
  for select to public
  using (current_setting('app.admin_bypass', true) = 'patient_reminders');

-- -----------------------------------------------------------------------------
-- Patients à qui un rappel PEUT être utile. Le code décide ensuite (séances de
-- la semaine, accès ouvert). Écartés ici : kiné non approuvé, CGU ou
-- consentement santé manquants, séance faite il y a moins de 20 h, rappels
-- arrêtés, notification déjà reçue sur le téléphone, comptes de test.
-- -----------------------------------------------------------------------------
create or replace function internal.reminder_email_candidates()
returns table (
  out_patient_id    uuid,
  out_email         text,
  out_full_name     text,
  out_trial_ends_at timestamptz,
  out_subscription  jsonb,
  out_assignments   jsonb,
  out_completed     jsonb
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_ids      uuid[];
  v_workouts uuid[];
  v_times    jsonb;
begin
  perform set_config('app.admin_bypass', 'admin_read', true);
  select coalesce(array_agg(p.id), '{}') into v_ids
  from public.patients p
  join public.instructors i on i.id = p.instructor_id and i.status = 'approved'
  where p.terms_accepted_at is not null
    and coalesce(p.email, '') <> ''
    and exists (select 1 from public.patient_recommended_workouts r where r.patient_id = p.id)
    and not exists (
      select 1 from public.workout_logs l
      where l.patient_id = p.id and l.completed_at > now() - interval '20 hours'
    );

  perform set_config('app.admin_bypass', 'patient_reminders', true);
  select coalesce(array_agg(pp.id), '{}') into v_ids
  from public.patient_profiles pp
  where pp.id = any (v_ids)
    and pp.health_data_consent_at is not null
    and not exists (
      select 1 from internal.patient_reminder_emails e
      where e.patient_id = pp.id and e.stopped_at is not null
    );

  perform set_config('app.admin_bypass', 'push', true);
  select coalesce(array_agg(x.id), '{}') into v_ids
  from unnest(v_ids) as x(id)
  where not exists (select 1 from public.push_tokens t where t.app_user_id = x.id);

  perform set_config('app.admin_bypass', 'test_accounts', true);
  select coalesce(array_agg(x.id), '{}') into v_ids
  from unnest(v_ids) as x(id)
  where not exists (select 1 from internal.test_accounts t where t.app_id = x.id);

  perform set_config('app.admin_bypass', 'admin_read', true);
  select coalesce(array_agg(distinct r.workout_id), '{}') into v_workouts
  from public.patient_recommended_workouts r
  where r.patient_id = any (v_ids);

  perform set_config('app.admin_bypass', 'patient_reminders', true);
  select coalesce(jsonb_object_agg(w.id::text, w.times_per_week), '{}'::jsonb) into v_times
  from public.workouts w
  where w.id = any (v_workouts);

  perform set_config('app.admin_bypass', 'admin_read', true);
  return query
  select
    p.id,
    p.email::text,
    p.full_name::text,
    p.trial_ends_at,
    (select jsonb_build_object(
              'plan', s.plan,
              'status', s.status,
              'current_period_end', s.current_period_end,
              'cancel_at_period_end', s.cancel_at_period_end)
       from public.subscriptions s where s.user_id = p.id limit 1),
    (select coalesce(jsonb_agg(jsonb_build_object(
              'workoutId', r.workout_id,
              'weekStartDate', to_char(r.week_start_date, 'YYYY-MM-DD'),
              'weekCount', r.week_count,
              'timesPerWeek', v_times -> (r.workout_id::text)) order by r.week_start_date, r.created_at), '[]'::jsonb)
       from public.patient_recommended_workouts r where r.patient_id = p.id),
    (select coalesce(jsonb_agg(l.completed_at), '[]'::jsonb)
       from public.workout_logs l
      where l.patient_id = p.id and l.completed_at > now() - interval '35 days')
  from public.patients p
  where p.id = any (v_ids);

  perform set_config('app.admin_bypass', '', true);
end;
$$;

-- -----------------------------------------------------------------------------
-- Réserve un rappel. true = le serveur peut l'envoyer. En une seule commande :
-- deux envois lancés en même temps ne peuvent pas passer tous les deux.
-- -----------------------------------------------------------------------------
create or replace function internal.claim_patient_reminder_email(
  p_patient_id uuid, p_week date, p_max integer
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_ok boolean;
begin
  perform set_config('app.admin_bypass', 'test_accounts', true);
  if exists (select 1 from internal.test_accounts t where t.app_id = p_patient_id) then
    perform set_config('app.admin_bypass', '', true);
    return false;
  end if;

  -- Un e-mail « du nouveau sur votre espace » est parti aujourd'hui : on se tait.
  perform set_config('app.admin_bypass', 'patient_seance_emails', true);
  if exists (
    select 1 from internal.patient_seance_emails s
    where s.patient_id = p_patient_id and s.sent_at > now() - interval '20 hours'
  ) then
    perform set_config('app.admin_bypass', '', true);
    return false;
  end if;

  perform set_config('app.admin_bypass', 'patient_reminders', true);
  insert into internal.patient_reminder_emails as e (patient_id, last_sent_at, week_start, sent_this_week)
  values (p_patient_id, now(), p_week, 1)
  on conflict (patient_id) do update
    set last_sent_at   = now(),
        week_start     = p_week,
        sent_this_week = case when e.week_start = p_week then e.sent_this_week + 1 else 1 end
    where e.stopped_at is null
      and (e.last_sent_at is null or e.last_sent_at < now() - interval '40 hours')
      and (e.week_start is distinct from p_week or e.sent_this_week < p_max);
  v_ok := found;
  perform set_config('app.admin_bypass', '', true);
  return v_ok;
end;
$$;

-- L'envoi a échoué : le rappel n'est pas compté et pourra repartir demain soir.
create or replace function internal.release_patient_reminder_email(p_patient_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'patient_reminders', true);
  update internal.patient_reminder_emails e
     set sent_this_week = greatest(e.sent_this_week - 1, 0),
         last_sent_at = now() - interval '20 hours'
   where e.patient_id = p_patient_id;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

-- Lien d'arrêt (p_stopped = true) ou reprise (false). false = compte inconnu.
create or replace function internal.set_patient_reminder_stopped(p_patient_id uuid, p_stopped boolean)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'patient_reminders', true);
  begin
    insert into internal.patient_reminder_emails as e (patient_id, stopped_at)
    values (p_patient_id, case when p_stopped then now() end)
    on conflict (patient_id) do update
      set stopped_at = case when p_stopped then coalesce(e.stopped_at, now()) end;
  exception when foreign_key_violation then
    perform set_config('app.admin_bypass', '', true);
    return false;
  end;
  perform set_config('app.admin_bypass', '', true);
  return true;
end;
$$;

commit;
