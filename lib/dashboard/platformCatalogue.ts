// Séances de la PLATEFORME (catalogue commun à tous les kinés), gardées en
// mémoire une heure (vitesse, 2026-12-13) : leur lecture prend ~0,5 s à
// chaque fois, et elle est refaite sur la fiche patient et sur « Mes séances ».
//
// Aucune donnée de patient ni de kiné ne doit JAMAIS passer par cette mémoire,
// partagée entre tous les comptes : la requête ne demande que les lignes sans
// auteur et sans patient, et isPublicCatalogue() revérifie chaque ligne reçue —
// au moindre doute, le résultat sert à la page en cours mais n'est pas gardé.
// L'appelant a déjà vérifié que la personne est un kiné validé.

// Ce catalogue ne change que par une migration, en général suivie d'un
// déploiement — qui redémarre le serveur et vide cette mémoire.
const KEEP_MS = 60 * 60_000;

type Row = {
  created_by: string | null;
  patient_id: string | null;
  workout_exercises?: { exercises: { created_by?: string | null; patient_id?: string | null } | null }[] | null;
};

/** Vrai seulement si tout appartient à la plateforme (ni auteur, ni patient). */
export function isPublicCatalogue(rows: Row[]): boolean {
  return (
    rows.length > 0 &&
    rows.every(
      (w) =>
        w.created_by === null &&
        w.patient_id === null &&
        (w.workout_exercises ?? []).every(
          // Un exercice illisible (null) dépend de la personne qui demande : pas gardé.
          (we) => we.exercises !== null && we.exercises.created_by === null && we.exercises.patient_id === null,
        ),
    )
  );
}

const kept = new Map<string, { rows: unknown[]; until: number }>();

/** `key` = la langue : les textes de la plateforme sont traduits à la lecture. */
export async function cachedCatalogue<T extends Row>(
  key: string,
  read: () => PromiseLike<{ data: unknown }>,
  now: () => number = Date.now,
): Promise<T[]> {
  const hit = kept.get(key);
  if (hit && hit.until > now()) return hit.rows as T[];
  const rows = ((await read()).data ?? []) as T[];
  if (isPublicCatalogue(rows)) kept.set(key, { rows, until: now() + KEEP_MS });
  return rows;
}
