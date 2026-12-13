/** Attend une action serveur appelée au clic (hors <form>). Quand l'action fait
 *  un redirect(), Next change la page lui-même PUIS rejette la promesse avec une
 *  erreur « NEXT_REDIRECT » : sans ce filtre elle remonte comme un bug (PostHog,
 *  2026-12-13). Toute autre erreur continue de remonter. */
export async function ignoreRedirect(result: void | Promise<void>): Promise<void> {
  try {
    await result;
  } catch (e) {
    const digest = (e as { digest?: unknown } | null)?.digest;
    if (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) return;
    throw e;
  }
}
