// Traduit les refus de Clerk (codes d'erreur) en une clé de texte de
// messages/<langue>/auth.json → login.form.errors. Sans dépendance, pour
// rester testable (loginErrors.test.ts).

export type LoginErrorKey =
  | "email"
  | "required"
  | "notFound"
  | "password"
  | "compromised"
  | "locked"
  | "tooMany"
  | "google"
  | "network"
  | "generic";

export type LoginError = { key: LoginErrorKey; minutes?: number };

type ApiError = { code?: string; meta?: { lockoutExpiresInSeconds?: number; lockout_expires_in_seconds?: number } };

/** Premier code d'erreur renvoyé par Clerk, ou null si ce n'en est pas une. */
export function clerkErrorCode(e: unknown): string | null {
  const first = (e as { errors?: ApiError[] } | null)?.errors?.[0];
  return first?.code ?? null;
}

export function toLoginError(e: unknown): LoginError {
  const err = e as { errors?: ApiError[]; status?: number } | null;
  const first = err?.errors?.[0];
  if (!first) {
    // Pas de réponse de Clerk : réseau coupé, requête bloquée…
    return { key: err?.status ? "generic" : "network" };
  }
  switch (first.code) {
    case "form_identifier_not_found":
    case "invitation_account_not_exists":
      return { key: "notFound" };
    case "form_param_format_invalid":
      return { key: "email" };
    case "form_param_nil":
      return { key: "required" };
    case "form_password_incorrect":
    case "form_password_validation_failed":
    case "form_password_or_identifier_incorrect":
      return { key: "password" };
    case "form_password_pwned":
    case "form_password_compromised":
      return { key: "compromised" };
    case "user_locked": {
      const s = first.meta?.lockoutExpiresInSeconds ?? first.meta?.lockout_expires_in_seconds ?? 3600;
      return { key: "locked", minutes: Math.max(1, Math.ceil(s / 60)) };
    }
    case "too_many_requests":
      return { key: "tooMany" };
  }
  return { key: err?.status === 429 ? "tooMany" : "generic" };
}

/**
 * Étape de Clerk à ouvrir quand la connexion demande autre chose qu'un mot de
 * passe (adresses internes de son composant <SignIn>). Null : pas de suite
 * connue — hors ligne, Clerk ne renvoie pas d'erreur mais une réponse vide.
 */
export function clerkStepFor(status: string | null | undefined): string | null {
  switch (status) {
    case "needs_second_factor":
      return "/login/factor-two";
    case "needs_client_trust":
      return "/login/client-trust";
    case "needs_new_password":
      return "/login/reset-password";
    case "needs_protect_check":
      return "/login/protect-check";
    default:
      return null;
  }
}

/** ?redirect_url=… : accepté seulement vers ce site (chemin ou adresse complète). */
export function internalRedirect(value: string | null, origin: string): string | null {
  if (!value || /[\\\u0000-\u001f]/.test(value)) return null;
  if (value.startsWith("//")) return null;
  try {
    const url = new URL(value, origin);
    return url.origin === origin ? url.pathname + url.search + url.hash : null;
  } catch {
    return null;
  }
}
