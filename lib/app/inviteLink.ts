// Lien d'invitation d'un patient (Philippe, 2026-12-30) : il mène à l'appli.
//
// Clerk fabrique une adresse chez lui (clerk.easyphysio.fr/v1/tickets/accept).
// L'iPhone n'ouvre l'appli que si le lien TOUCHÉ dans l'e-mail est à nous : on
// envoie donc easyphysio.fr/invitation?invite=<ticket>.
//   - appli installée : elle s'ouvre, l'inscription s'y fait ;
//   - sinon, sur téléphone, la page propose l'appli puis « ouvrir mon invitation » ;
//   - ordinateur, ou appli absente des magasins : on continue chez Clerk.
// Dans tous les cas, /invitation renvoie vers l'adresse de Clerk, reconstruite
// ici à partir du ticket seul : jamais une adresse reçue.

const TICKET = /^[\w.-]{20,4000}$/;

/** Domaine de Clerk, écrit en base64 dans la clé publique. */
function clerkHost(publishableKey: string | undefined): string | null {
  const coded = /^pk_(?:live|test)_(.+)$/.exec(publishableKey ?? "")?.[1];
  if (!coded) return null;
  try {
    const host = atob(coded).replace(/\$$/, "");
    return /^[a-z0-9.-]+$/i.test(host) ? host : null;
  } catch {
    return null;
  }
}

/** Notre lien pour cette invitation ; l'adresse de Clerk telle quelle si elle a changé de forme. */
export function inviteUrl(clerkUrl: string, origin: string, publishableKey: string | undefined): string {
  try {
    const u = new URL(clerkUrl);
    const ticket = u.searchParams.get("ticket");
    if (u.host === clerkHost(publishableKey) && u.pathname === "/v1/tickets/accept" && [...u.searchParams.keys()].length === 1 && ticket && TICKET.test(ticket)) {
      return `${origin}/invitation?invite=${ticket}`;
    }
  } catch {
    // Adresse illisible : gardée telle quelle.
  }
  return clerkUrl;
}

/** Adresse de Clerk pour ce ticket, ou null s'il n'a pas la forme attendue. */
export function clerkAcceptUrl(ticket: string | undefined, publishableKey: string | undefined): string | null {
  const host = clerkHost(publishableKey);
  return host && ticket && TICKET.test(ticket) ? `https://${host}/v1/tickets/accept?ticket=${ticket}` : null;
}
