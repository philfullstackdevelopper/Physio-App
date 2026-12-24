-- EasyPhysio — Migration 0105 : « du nouveau » par e-mail, au plus un par jour
-- À appliquer avec : node scripts/migrate.mjs --only 0105_patient_seance_email.sql
-- Rejouable sans risque (if not exists / create or replace / drop policy if exists).
--
-- BUT : quand un kiné attribue ou ajuste une séance, le patient reçoit un e-mail
-- « Du nouveau sur votre espace EasyPhysio ». Pour ne pas le déranger dix fois
-- dans la même journée, la base retient l'heure du dernier e-mail.
--
-- CE QUE ÇA CHANGE POUR L'ISOLATION DES DONNÉES, EN CLAIR :
--   - Une nouvelle table `internal.patient_seance_emails` : l'identifiant du
--     patient et l'heure du dernier e-mail. Rien d'autre : ni adresse, ni nom,
--     ni séance, ni donnée de santé.
--   - Elle vit dans le schéma `internal`, que PostgREST n'expose jamais :
--     personne ne peut la lire ni l'écrire depuis son navigateur.
--   - Le serveur a déjà vérifié que le patient est bien celui du kiné connecté
--     avant d'appeler ces fonctions (lib/patient/seanceEmail.ts).
--   - Les patients de test ne reçoivent jamais rien (adresses inventées).
--   - La ligne disparaît avec le compte du patient.
--   Aucune règle existante n'est modifiée.

begin;

create table if not exists internal.patient_seance_emails (
  patient_id uuid primary key references public.app_users (app_id) on delete cascade,
  sent_at    timestamptz not null default now()
);

alter table internal.patient_seance_emails enable row level security;
alter table internal.patient_seance_emails force row level security;

drop policy if exists patient_seance_emails_server_only on internal.patient_seance_emails;
create policy patient_seance_emails_server_only on internal.patient_seance_emails
  for all to public
  using (current_setting('app.admin_bypass', true) = 'patient_seance_emails')
  with check (current_setting('app.admin_bypass', true) = 'patient_seance_emails');

-- « Puis-je écrire à ce patient maintenant ? » Oui → l'heure est notée aussitôt,
-- donc deux clics simultanés ne donnent qu'un e-mail. 20 heures plutôt que 24 :
-- un kiné qui travaille le soir puis le lendemain matin prévient bien deux fois.
create or replace function internal.claim_patient_seance_email(p_patient_id uuid)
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

  perform set_config('app.admin_bypass', 'patient_seance_emails', true);
  insert into internal.patient_seance_emails as e (patient_id, sent_at)
  values (p_patient_id, now())
  on conflict (patient_id) do update set sent_at = now()
    where e.sent_at < now() - interval '20 hours';
  v_ok := found;
  perform set_config('app.admin_bypass', '', true);
  return v_ok;
end;
$$;

-- L'envoi a échoué : on oublie, le prochain changement pourra réessayer.
create or replace function internal.release_patient_seance_email(p_patient_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'patient_seance_emails', true);
  delete from internal.patient_seance_emails where patient_id = p_patient_id;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

commit;
