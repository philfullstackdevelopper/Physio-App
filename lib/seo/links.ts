// Règles « rel » des liens publics (méthode SEO du 2026-12-30). Sans import :
// lu aussi par les tests et par le contrôle quotidien.

/**
 * Connexion et inscription : chaque page du site y mène plusieurs fois, et ces
 * pages captaient à elles seules un tiers des liens internes. On dit à Google
 * de ne pas les suivre. L'adresse exacte seulement : une page qui se vend
 * (tarifs, fonctionnalités, guides) ne doit JAMAIS recevoir nofollow.
 */
const ACCOUNT_PATH = /^\/(?:login|signup)(?:[/?#]|$)/;

export const isAccountPath = (href: string) => ACCOUNT_PATH.test(href);

/** `rel` d'un lien interne : « nofollow » vers connexion / inscription, rien ailleurs. */
export const accountRel = (href: string): "nofollow" | undefined => (isAccountPath(href) ? "nofollow" : undefined);

/** Logiciels concurrents ou voisins : cités comme source datée d'un prix, sans les recommander à Google.
 * App'Ines (site de remplacements, pas un concurrent) n'y est plus : lien normal, décision de Philippe du 2026-12-30. */
const VENDORS = [
  "adrine.in", "andrewapp.com", "axomove.com", "cegedim-sante.com", "clicgest.ma", "cliniko.com", "embodiaapp.com",
  "exerciseprolive.com", "exorlive.com", "fullphysio.com", "hep2go.com", "hexfit.com", "jane.app", "kinedo.app", "kinedoc.com",
  "kinehub.fr", "kinesuite.com", "kinevolu.fr", "medbridge.com", "milo-kine.fr", "monassistantkine.fr", "phydeo.com",
  "physication.de", "physioapp.ch", "physiocarepms.com", "physiodesk.org", "physiom.tech", "physitrack.com", "plusphysio.com",
  "rehabguru.com", "rehabmypatient.com", "rehasaku.com", "simpleset.net", "smartpt.in", "sophyapp.com", "topaze.com", "vald.com",
  "valdperformance.com", "vega-logiciel.fr", "weasyo.com", "wibbi.com",
];

/** `rel` d'un lien vers un autre site. Les sources officielles et les études gardent un lien normal. */
export function outboundRel(href: string): string {
  const host = URL.canParse(href) ? new URL(href).hostname : "";
  const vendor = VENDORS.some((v) => host === v || host.endsWith(`.${v}`));
  return vendor ? "noopener noreferrer nofollow" : "noopener noreferrer";
}
