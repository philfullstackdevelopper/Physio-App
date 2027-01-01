// Traductions du contenu de la plateforme stocké en base (voir
// lib/i18n/dbContent.ts). Chargé à la demande (import dynamique), pour ne pas
// alourdir les pages de ceux qui n'en ont pas besoin.
import en from "./en.json" with { type: "json" };
import de from "./de.json" with { type: "json" };
import nl from "./nl.json" with { type: "json" };
import ja from "./ja.json" with { type: "json" };
import es from "./es.json" with { type: "json" };
import it from "./it.json" with { type: "json" };
import pt from "./pt.json" with { type: "json" };

export const CONTENT: Record<string, Record<string, string>> = { en, de, nl, es, it, pt, ja };
