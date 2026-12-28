-- 0109 — Les patients déjà inscrits gardent l'accès gratuit promis.
--
-- Le 28/12/2026, l'offre change : tout NOUVEAU patient a 1 mois gratuit
-- (carte demandée au départ) au lieu de l'accès gratuit sans carte jusqu'au
-- 31 mars 2027. Ceux qui sont déjà là se sont inscrits avec l'ancienne
-- promesse : on inscrit cette date sur leur fiche, ils ne voient pas l'écran
-- de paiement avant. Une date plus lointaine (compte de test) est conservée.
-- Aucune règle d'accès (RLS) ne change. À appliquer juste AVANT la mise en
-- ligne du nouveau code.
--
-- La sécurité par ligne cache les patients même au propriétaire de la base :
-- elle est levée pour cette seule transaction (même méthode que 0096) puis
-- remise ; aucune autre connexion ne la voit levée. `app.admin_bypass` est
-- l'autorisation demandée par le garde-fou patients_guard_trial (0061).
set local lock_timeout = '5s';
select set_config('app.admin_bypass', 'patient_trial', true);
alter table public.patients no force row level security;

update public.patients
   set trial_ends_at = timestamptz '2027-03-31 23:59:59+02'
 where trial_ends_at is null
    or trial_ends_at < timestamptz '2027-03-31 23:59:59+02';

alter table public.patients force row level security;
select set_config('app.admin_bypass', '', true);
