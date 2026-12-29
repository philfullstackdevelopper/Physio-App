// Cartes Clerk (inscription, invitation) sur écran peu haut — petit téléphone
// ou portable de 13" : marges et espacements internes resserrés pour que la
// page tienne sans défiler (audit des formats d'écran, 2026-10-10). Même
// seuil que la variante Tailwind `short:` (globals.css). À étaler dans
// `appearance.elements`. Sans effet sur un écran de plus de 800 px de haut.
const SHORT = "@media (max-height: 800px)";

export const compactClerkElements = {
  card: { [SHORT]: { padding: "1rem 1.75rem 0.875rem", gap: "0.75rem" } },
  header: { [SHORT]: { gap: "0.125rem" } },
  main: { [SHORT]: { gap: "0.75rem" } },
  form: { [SHORT]: { gap: "0.625rem" } },
  formFieldRow: { [SHORT]: { gap: "0.5rem" } },
  footerAction: { [SHORT]: { padding: "0.625rem 1rem" } },
};

// Dans l'appli mobile (lib/app/nativeApp.ts) : pas de bouton « Google ». Google
// s'ouvrirait dans le navigateur du téléphone, hors de l'appli, et la connexion
// n'y reviendrait pas. Reste l'adresse e-mail. À étaler EN DERNIER dans
// `appearance.elements`.
export const nativeAppClerkElements = {
  socialButtonsRoot: { display: "none" },
  socialButtons: { display: "none" },
  dividerRow: { display: "none" },
};

// Connexion et inscription kiné (components/AuthFrame.tsx) : le formulaire de
// Clerk est posé directement sur le fond de la page — ni carte, ni ombre, ni
// pied gris — avec des champs et des boutons faciles à toucher du doigt.
const control = { minHeight: "2.875rem", fontSize: "0.9375rem", borderRadius: "0.75rem", [SHORT]: { minHeight: "2.5rem" } };

export const plainClerkElements = {
  rootBox: { width: "100%" },
  cardBox: { width: "100%", maxWidth: "100%", overflow: "visible", border: "none", boxShadow: "none", borderRadius: 0 },
  card: { padding: "2px", gap: "1.25rem", background: "transparent", border: "none", boxShadow: "none", overflow: "visible", [SHORT]: { gap: "0.75rem" } },
  logoBox: { display: "none" },
  headerTitle: { fontSize: "1.625rem", lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em" },
  headerSubtitle: { fontSize: "0.9375rem" },
  main: { gap: "1.125rem", [SHORT]: { gap: "0.75rem" } },
  // « & > div » : Clerk range les champs dans un bloc à lui, avec un écart plus
  // grand entre e-mail et mot de passe qu'avant le bouton (2026-12-28).
  form: { gap: "1.375rem", "& > div": { rowGap: "1.125rem" }, [SHORT]: { gap: "1rem", "& > div": { rowGap: "0.75rem" } } },
  socialButtonsBlockButton: { ...control, background: "#fff" },
  socialButtonsBlockButtonText: { fontSize: "0.9375rem" },
  formFieldLabel: { fontSize: "0.875rem" },
  formFieldInput: { ...control, background: "#fff" },
  // Bleu uni, comme tous les boutons du site (sans le dégradé ni l'ombre de Clerk).
  formButtonPrimary: { ...control, boxShadow: "none !important", "&::after": { display: "none" } },
  footer: { background: "transparent" },
  footerAction: { padding: "0.75rem 0 !important", whiteSpace: "nowrap", border: "none !important", [SHORT]: { padding: "0.375rem 0 !important" } },
  footerItem: { padding: "0.25rem 0 !important", border: "none !important" },
  footerActionText: { fontSize: "0.875rem" },
  footerActionLink: { fontSize: "0.875rem" },
};
