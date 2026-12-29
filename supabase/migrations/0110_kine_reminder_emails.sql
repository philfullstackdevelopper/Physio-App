-- =============================================================================
-- EasyPhysio — Migration 0110 : e-mails automatiques aux kinés
--
-- PAS ENCORE APPLIQUÉE. À lancer après l'accord de Philippe :
--   node scripts/migrate.mjs --only 0110_kine_reminder_emails.sql
-- Rejouable sans risque (if not exists / create or replace / drop policy if exists).
--
-- BUT : aider un kiné inscrit à démarrer (ajouter un patient, lui donner un
-- programme). Quatre e-mails possibles, chacun envoyé UNE seule fois, au moins
-- 5 jours entre deux, avec un lien d'arrêt dans chacun.
--
-- CE QUE ÇA CHANGE POUR L'ISOLATION DES DONNÉES, EN CLAIR :
--   * une nouvelle table `internal.kine_reminder_emails` : quels e-mails un
--     kiné a déjà reçus, quand, et s'il a demandé l'arrêt. Ni les kinés, ni les
--     patients, ni l'API ne peuvent la lire. Seul le serveur l'utilise.
--   * AUCUNE règle d'accès existante n'est modifiée ni élargie : personne ne
--     voit une ligne de plus qu'avant.
--   * aucune donnée de patient n'est enregistrée ici.
-- =============================================================================

begin;

create table if not exists internal.kine_reminder_emails (
  instructor_id uuid primary key references public.app_users (app_id) on delete cascade,
  sent_kinds    text[] not null default '{}',
  last_sent_at  timestamptz,
  stopped_at    timestamptz
);

alter table internal.kine_reminder_emails enable row level security;
alter table internal.kine_reminder_emails force row level security;

drop policy if exists kine_reminder_emails_server_only on internal.kine_reminder_emails;
create policy kine_reminder_emails_server_only on internal.kine_reminder_emails
  for all to public
  using (current_setting('app.admin_bypass', true) = 'kine_reminders')
  with check (current_setting('app.admin_bypass', true) = 'kine_reminders');

-- Ce que chaque kiné a déjà reçu.
create or replace function internal.kine_reminder_states()
returns table (
  out_instructor_id uuid,
  out_sent_kinds    text[],
  out_last_sent_at  timestamptz,
  out_stopped       boolean
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'kine_reminders', true);
  return query
    select e.instructor_id, e.sent_kinds, e.last_sent_at, e.stopped_at is not null
    from internal.kine_reminder_emails e;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

-- Réserve un e-mail. true = le serveur peut l'envoyer. En une seule commande :
-- deux envois lancés en même temps ne peuvent pas passer tous les deux.
create or replace function internal.claim_kine_reminder_email(
  p_instructor_id uuid, p_kind text, p_min_gap_days integer
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_ok boolean;
begin
  perform set_config('app.admin_bypass', 'kine_reminders', true);
  insert into internal.kine_reminder_emails as e (instructor_id, sent_kinds, last_sent_at)
  values (p_instructor_id, array[p_kind], now())
  on conflict (instructor_id) do update
    set sent_kinds = e.sent_kinds || p_kind,
        last_sent_at = now()
    where e.stopped_at is null
      and not (p_kind = any (e.sent_kinds))
      and (e.last_sent_at is null or e.last_sent_at < now() - make_interval(days => p_min_gap_days));
  v_ok := found;
  perform set_config('app.admin_bypass', '', true);
  return v_ok;
end;
$$;

-- L'envoi a échoué : l'e-mail n'est pas compté et pourra repartir le lendemain.
create or replace function internal.release_kine_reminder_email(p_instructor_id uuid, p_kind text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'kine_reminders', true);
  update internal.kine_reminder_emails e
     set sent_kinds = array_remove(e.sent_kinds, p_kind),
         last_sent_at = null
   where e.instructor_id = p_instructor_id;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

-- Lien d'arrêt (p_stopped = true) ou reprise (false). false = compte inconnu.
create or replace function internal.set_kine_reminder_stopped(p_instructor_id uuid, p_stopped boolean)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'kine_reminders', true);
  begin
    insert into internal.kine_reminder_emails as e (instructor_id, stopped_at)
    values (p_instructor_id, case when p_stopped then now() end)
    on conflict (instructor_id) do update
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
