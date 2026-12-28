-- EasyPhysio — Migration 0107 : la table des exercices masqués, absente en ligne
-- Appliquée sur Scalingo le 2026-12-28 (accord de Philippe) :
--   node scripts/migrate.mjs --only 0107_hidden_exercises_table.sql
-- Peut être relancée sans risque.
--
-- Pourquoi : dans « Mes exercices », un kiné peut masquer un exercice qu'il
-- n'utilise pas. La table prévue pour cela (migration 0037) n'a jamais été
-- créée dans la base Scalingo : la liste renvoyait une erreur 404 à chaque
-- ouverture, et « Masquer » échouait toujours (constaté le 2026-12-28).
--
-- Ce que fait cette migration, en clair :
--   1. crée la table : une ligne = « tel kiné a masqué tel exercice ». Aucune
--      donnée de santé, aucune donnée de patient ;
--   2. règle d'accès : un kiné connecté ne lit, n'ajoute et ne retire que SES
--      propres lignes. Il ne voit pas ce qu'un autre kiné a masqué, et ne peut
--      rien masquer à sa place. Même règle que pour les séances masquées
--      (instructor_hidden_workouts) ;
--   3. prévient PostgREST que la table existe.
-- L'exercice lui-même et les séances qui l'utilisent ne changent pas.

create table if not exists public.instructor_hidden_exercises (
  instructor_id uuid not null references public.instructors (id) on delete cascade,
  exercise_id   uuid not null references public.exercises (id) on delete cascade,
  hidden_at     timestamptz not null default now(),
  primary key (instructor_id, exercise_id)
);

alter table public.instructor_hidden_exercises enable row level security;
alter table public.instructor_hidden_exercises force row level security;

drop policy if exists hidden_ex_instructor_all on public.instructor_hidden_exercises;
create policy hidden_ex_instructor_all on public.instructor_hidden_exercises
  for all
  using (instructor_id = (select public.current_app_user_id()))
  with check (instructor_id = (select public.current_app_user_id()));

notify pgrst, 'reload schema';

