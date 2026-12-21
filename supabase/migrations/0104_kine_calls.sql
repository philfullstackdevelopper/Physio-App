-- EasyPhysio — Migration 0104 : appels réservés par les kinés (page /kine)
-- À appliquer avec : node scripts/migrate.mjs --only 0104_kine_calls.sql
-- Rejouable sans risque (if not exists / create or replace / drop policy if exists).
--
-- BUT : sur /kine, un kiné réserve un premier appel de 10 minutes avec Philippe,
-- en choisissant un jour et une heure.
--
-- CE QUE ÇA CHANGE POUR L'ISOLATION DES DONNÉES, EN CLAIR :
--   - Une nouvelle table `internal.kine_calls` : heure de l'appel, e-mail,
--     téléphone, page d'où vient le kiné, langue, dates. Aucune donnée de
--     patient ni de santé, pas de nom, pas d'adresse IP.
--   - Elle vit dans le schéma `internal`, que PostgREST n'expose jamais :
--     personne ne peut la lire ni l'écrire depuis son navigateur.
--   - La page publique n'apprend qu'une chose : les heures déjà prises, sans
--     savoir par qui.
--   - Une heure ne peut être prise que par une seule personne (règle de la base,
--     même si deux kinés cliquent en même temps). Au plus 2 appels à venir par
--     adresse et 20 réservations par heure, contre les robots.
--   - Lecture complète, « C'est fait » et suppression : seulement par
--     l'administrateur (/admin). Supprimer un appel libère son heure.
--   - Une deuxième table, `internal.google_agenda` : une seule ligne, l'accès au
--     Google Agenda de Philippe, donné par lui depuis /admin. Même protection :
--     lue et écrite seulement par le serveur. Il est inutilisable sans le mot de
--     passe Google rangé à part, dans les variables de Scalingo.
--   - Les appels de plus de 12 mois sont effacés à chaque nouvelle réservation.
--   Aucune règle existante n'est modifiée.

begin;

create table if not exists internal.kine_calls (
  id         uuid primary key default gen_random_uuid(),
  slot       timestamptz not null unique,
  email      text not null,
  phone      text not null,
  source     text not null default 'direct',
  locale     text not null default 'fr',
  created_at timestamptz not null default now(),
  called_at  timestamptz
);
create index if not exists kine_calls_created_idx on internal.kine_calls (created_at);

alter table internal.kine_calls enable row level security;
alter table internal.kine_calls force row level security;

drop policy if exists kine_calls_server_only on internal.kine_calls;
create policy kine_calls_server_only on internal.kine_calls
  for all to public
  using (current_setting('app.admin_bypass', true) = 'kine_calls')
  with check (current_setting('app.admin_bypass', true) = 'kine_calls');

-- Heures déjà prises, à venir. Rien d'autre ne sort.
create or replace function internal.kine_calls_taken()
returns setof timestamptz
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'kine_calls', true);
  return query select c.slot from internal.kine_calls c where c.slot > now();
  perform set_config('app.admin_bypass', '', true);
end;
$$;

-- Réserve une heure. Renvoie 'ok', 'taken' (déjà prise), 'busy' (limite) ou
-- 'invalid'. Les heures proposées sont vérifiées par le serveur (lib/kineCalls.ts).
create or replace function internal.kine_call_book(p_id uuid, p_slot timestamptz, p_email text, p_phone text, p_source text, p_locale text)
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_email text := lower(trim(p_email));
  v_result text;
begin
  if p_id is null or p_slot is null or p_slot <= now() or p_slot > now() + interval '60 days'
     or v_email is null or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 254
     or p_phone is null or p_phone !~ '^\+?[0-9]{8,15}$' then
    return 'invalid';
  end if;
  perform set_config('app.admin_bypass', 'kine_calls', true);
  delete from internal.kine_calls where created_at < now() - interval '12 months';
  if (select count(*) from internal.kine_calls where created_at > now() - interval '1 hour') >= 20
     or (select count(*) from internal.kine_calls c where c.email = v_email and c.slot > now()) >= 2 then
    v_result := 'busy';
  else
    insert into internal.kine_calls (id, slot, email, phone, source, locale)
    values (
      p_id, p_slot, v_email, p_phone,
      case when p_source ~ '^[a-z0-9-]{1,60}$' then p_source else 'direct' end,
      case when p_locale = 'en' then 'en' else 'fr' end
    )
    on conflict (slot) do nothing;
    v_result := case when found then 'ok' else 'taken' end;
  end if;
  perform set_config('app.admin_bypass', '', true);
  return v_result;
end;
$$;

-- Appels à passer d'abord, dans l'ordre ; puis ceux déjà passés, récents en tête.
create or replace function internal.admin_list_kine_calls()
returns table(id uuid, slot timestamptz, email text, phone text, source text, locale text, called_at timestamptz)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'kine_calls', true);
  return query
    select c.id, c.slot, c.email, c.phone, c.source, c.locale, c.called_at
      from internal.kine_calls c
     order by (c.called_at is null) desc,
              case when c.called_at is null then c.slot end asc,
              c.slot desc;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

create or replace function internal.admin_kine_call_done(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'kine_calls', true);
  update internal.kine_calls c set called_at = now() where c.id = p_id and c.called_at is null;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

create or replace function internal.admin_delete_kine_call(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'kine_calls', true);
  delete from internal.kine_calls c where c.id = p_id;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

-- Accès au Google Agenda de Philippe : au plus une ligne.
create table if not exists internal.google_agenda (
  only_row      boolean primary key default true check (only_row),
  refresh_token text not null,
  connected_at  timestamptz not null default now()
);
alter table internal.google_agenda enable row level security;
alter table internal.google_agenda force row level security;

drop policy if exists google_agenda_server_only on internal.google_agenda;
create policy google_agenda_server_only on internal.google_agenda
  for all to public
  using (current_setting('app.admin_bypass', true) = 'google_agenda')
  with check (current_setting('app.admin_bypass', true) = 'google_agenda');

create or replace function internal.google_agenda_get()
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v text;
begin
  perform set_config('app.admin_bypass', 'google_agenda', true);
  select g.refresh_token into v from internal.google_agenda g;
  perform set_config('app.admin_bypass', '', true);
  return v;
end;
$$;

-- Null : déconnecte.
create or replace function internal.google_agenda_set(p_token text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform set_config('app.admin_bypass', 'google_agenda', true);
  delete from internal.google_agenda;
  if p_token is not null then
    insert into internal.google_agenda (refresh_token) values (p_token);
  end if;
  perform set_config('app.admin_bypass', '', true);
end;
$$;

commit;
