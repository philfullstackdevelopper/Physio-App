// Exercices créés par les kinés (Philippe, 2026-11-04, idée de Jonathan
// Feltus) : pour un patient, pour la banque du kiné, ou proposés à tous après
// vérification par EasyPhysio dans /admin. Règles d'accès : migration
// supabase/migrations/0081_kine_exercises.sql.

/** Traducteur « exercise.contributor » (next-intl) fourni par l'appelant ;
 *  absent = français. Pas d'import JSON ici : fichier testé par node:test. */
type Tr = (key: string, values?: Record<string, string | number>) => string;

export type PublicationStatus = "private" | "pending" | "published" | "changes_requested" | "declined";

/** Récompense (Philippe, 2026-11-04) : à 5 exercices publiés, le kiné devient
 *  « Contributeur EasyPhysio », et les principaux contributeurs sont classés
 *  dans « Mes exercices ». (L'ancienne remise sur la part d'EasyPhysio n'a plus
 *  de sens depuis le modèle du 2026-11-04 : EasyPhysio ne prend rien sur les
 *  paiements du kiné. La table instructor_fee_waivers reste, inutilisée.) */
export const CONTRIBUTOR_THRESHOLD = 5;

/** Reconnaissance sobre, sur le modèle de GitHub, Figma Community ou Stack
 *  Overflow (Philippe, 2026-11-04 : « premium et pro », pas de jeu) : le kiné
 *  est crédité sur ses exercices (« Proposé par »), et un titre discret
 *  s'affiche à 5, 10 et 20 exercices publiés (comme les x2/x3 de GitHub). */
export function contributorTitle(published: number, t?: Tr): string | null {
  if (published >= 20) return t ? t("titleTimes", { n: 20 }) : "Contributeur EasyPhysio ×20";
  if (published >= 10) return t ? t("titleTimes", { n: 10 }) : "Contributeur EasyPhysio ×10";
  if (published >= CONTRIBUTOR_THRESHOLD) return t ? t("title") : "Contributeur EasyPhysio";
  return null;
}

/** La prochaine étape, en une phrase (infobulle), ou null après 20. */
export function nextContributorStep(published: number, t?: Tr): string | null {
  const next = [CONTRIBUTOR_THRESHOLD, 10, 20].find((n) => published < n);
  if (!next) return null;
  const left = next - published;
  if (t) {
    const tTitle = next === CONTRIBUTOR_THRESHOLD ? t("title") : t("titleTimes", { n: next });
    return t("nextStep", { count: left, title: tTitle });
  }
  const title = next === CONTRIBUTOR_THRESHOLD ? "Contributeur EasyPhysio" : `Contributeur EasyPhysio ×${next}`;
  return `Encore ${left} exercice${left > 1 ? "s" : ""} publié${left > 1 ? "s" : ""} pour « ${title} ».`;
}

/** Initiales d'un auteur (« J. Martin · Cabinet X » → « JM »). */
export function authorInitials(label: string | null | undefined): string {
  const name = (label ?? "").split("·")[0].replace(/^(dr|docteur)\.?\s+/i, "").trim();
  const parts = name.split(/[\s.-]+/).filter(Boolean);
  const letters = (parts.length >= 2 ? [parts[0], parts[parts.length - 1]] : parts).map((w) => w[0]?.toUpperCase() ?? "");
  return letters.join("").slice(0, 2) || "K";
}

export interface ContributorRank {
  authorId: string;
  label: string;
  count: number;
  contributor: boolean;
}

/** Classement des kinés par exercices publiés (les plus nombreux d'abord). */
export function contributorRanking(
  exercises: { created_by: string | null; publication_status: PublicationStatus; author_label: string | null }[],
  limit = Number.POSITIVE_INFINITY,
  /** Nom affiché d'un auteur sans libellé (« Un kiné » en français). */
  unknownLabel = "Un kiné",
): ContributorRank[] {
  const byAuthor = new Map<string, ContributorRank>();
  for (const ex of exercises) {
    if (!ex.created_by || ex.publication_status !== "published") continue;
    const cur = byAuthor.get(ex.created_by) ?? { authorId: ex.created_by, label: ex.author_label || unknownLabel, count: 0, contributor: false };
    cur.count += 1;
    if (ex.author_label) cur.label = ex.author_label;
    byAuthor.set(ex.created_by, cur);
  }
  return [...byAuthor.values()]
    .map((r) => ({ ...r, contributor: r.count >= CONTRIBUTOR_THRESHOLD }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "fr"))
    .slice(0, limit);
}

/** Vidéo filmée au téléphone : formats lus par les navigateurs, taille max. */
export const KINE_VIDEO_MAX_MB = 80;
export const KINE_VIDEO_TYPES: Record<string, string> = {
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "video/webm": "webm",
};

/** Clé d'une vidéo de kiné dans le stockage R2, relative au dossier des
 *  vidéos d'exercices : kines/<id de l'exercice>/<horodatage>.<ext>. */
export const KINE_VIDEO_KEY = /^kines\/([0-9a-f-]{36})\/\d{10,16}\.(mp4|mov|webm)$/i;

export const STATUS_PILL: Record<PublicationStatus, { label: string; tone: string }> = {
  private: { label: "Ma banque", tone: "bg-brand-soft text-brand" },
  pending: { label: "En vérification", tone: "bg-warn-soft text-warn" },
  published: { label: "Public · validé", tone: "bg-ok-soft text-ok" },
  changes_requested: { label: "À corriger", tone: "bg-danger-soft text-danger" },
  declined: { label: "Gardé privé", tone: "bg-app-bg text-muted" },
};

/** Libellé de la pastille dans la langue de l'interface (`t` = traducteur
 *  « exercise.publicationStatus » ; absent = STATUS_PILL, en français). */
export function statusPillLabel(status: PublicationStatus, t?: (key: string) => string): string {
  return t ? t(status) : STATUS_PILL[status].label;
}

/** Un exercice que le kiné peut (encore) proposer à tous. */
export function canRequestPublication(ex: { publication_status: PublicationStatus; patient_id: string | null }): boolean {
  return ex.patient_id === null && ["private", "changes_requested", "declined"].includes(ex.publication_status);
}

/** Un exercice réservé à un patient ne se propose que pour lui ; patientId
 *  null = une séance de la bibliothèque, partagée entre patients. */
export function fitsPatient(ex: { patient_id?: unknown }, patientId: string | null): boolean {
  return !ex.patient_id || (patientId !== null && ex.patient_id === patientId);
}

/** Les étapes du formulaire, en une consigne lisible par la séance guidée
 *  (lib/exercise/steps.ts découpe à chaque « . »). */
export function stepsToInstructions(steps: string[]): string | null {
  const clean = steps
    .map((s) => s.trim().replace(/\s+/g, " ").replace(/[.。\s]+$/, ""))
    .filter(Boolean);
  // Une étape écrite en japonais ou en chinois se termine par « 。 », sans espace.
  const sentences = clean.map((s) => (/[\u3040-\u30ff\u4e00-\u9fff]/.test(s) ? `${s}。` : `${s}. `));
  return clean.length ? sentences.join("").trimEnd() : null;
}

/** Recherche de doublons avant de créer : mots du nom en commun. */
export function similarExercises<T extends { name: string; search_keywords?: string[] | null }>(
  name: string,
  pool: T[],
  limit = 3,
): T[] {
  const words = normalizeWords(name).filter((w) => w.length >= 4);
  if (words.length === 0) return [];
  return pool
    .map((ex) => {
      const hay = normalizeWords([ex.name, ...(ex.search_keywords ?? [])].join(" "));
      const score = words.filter((w) => hay.some((h) => h.startsWith(w) || w.startsWith(h))).length;
      return { ex, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.ex);
}

function normalizeWords(s: string): string[] {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);
}
