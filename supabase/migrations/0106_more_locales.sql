-- Physio-App — Migration 0106 : autoriser d'autres langues d'interface
-- (Philippe, 2026-12-25 : « adapt easyphysio to their specific language »).
--
-- PAS ENCORE APPLIQUÉE : attend l'accord de Philippe. À appliquer avant de
-- rendre visible une nouvelle langue (READY_LOCALES, i18n/locales.ts).
--
-- Ce que fait cette migration, en clair :
--   - app_users.locale accepte n'importe quel code de langue en deux lettres
--     minuscules ('fr', 'en', 'ja'…) au lieu de 'fr' et 'en' seulement. La
--     liste des langues réelles reste dans l'application (i18n/locales.ts),
--     vérifiée avant chaque écriture : ajouter une langue ne demandera plus
--     de migration ;
--   - internal.set_app_user_locale, la seule porte d'écriture de cette
--     colonne, applique la même règle et refuse toujours le reste.
-- Aucune donnée n'est modifiée. AUCUNE règle d'accès (RLS) n'est touchée :
-- personne ne peut lire ni écrire une ligne de plus qu'avant.

alter table public.app_users
  drop constraint if exists app_users_locale_check;
alter table public.app_users
  add constraint app_users_locale_check
  check (locale is null or locale ~ '^[a-z]{2}$');

create or replace function internal.set_app_user_locale(p_clerk_id text, p_locale text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if p_locale is null or p_locale !~ '^[a-z]{2}$' then
    raise exception 'langue non prise en charge : %', p_locale;
  end if;
  perform set_config('app.admin_bypass', 'app_users', true);
  update public.app_users set locale = p_locale where clerk_id = p_clerk_id;
end;
$$;
