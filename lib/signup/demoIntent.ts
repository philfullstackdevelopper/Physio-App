// Ce que le visiteur faisait dans la démo quand on lui a proposé de créer son
// compte (Philippe, 2026-12-28) : après l'inscription, il arrive directement
// sur le même écran, vide, dans son vrai espace, au lieu de l'accueil.
//
// Gardé dans l'onglet seulement (sessionStorage, pas de cookie), effacé à la
// fermeture. Seul un mot de cette liste est accepté : jamais une adresse.
const DESTINATIONS = {
  seance: "/dashboard/seances?nouvelle=1",
  patient: "/dashboard/patients/new",
  message: "/dashboard/patients/new",
  exercice: "/dashboard/exercises",
} as const;

export const DEMO_INTENT_KEY = "inscription-suite";

export function isDemoIntent(value: unknown): value is keyof typeof DESTINATIONS {
  return typeof value === "string" && Object.hasOwn(DESTINATIONS, value);
}

/** L'écran où arriver après l'inscription, ou l'accueil si rien de connu. */
export function destinationAfterSignup(value: unknown): string {
  return isDemoIntent(value) ? DESTINATIONS[value] : "/dashboard";
}
