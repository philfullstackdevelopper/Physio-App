import { getTranslations } from "next-intl/server";
import { callIcs } from "@/lib/kineCalls";

// Fichier d'agenda de l'appel réservé : l'heure vient de l'adresse, rien n'est
// lu en base et aucune donnée personnelle n'y figure.
export async function GET(request: Request) {
  const ms = Date.parse(new URL(request.url).searchParams.get("slot") ?? "");
  if (Number.isNaN(ms)) return new Response(null, { status: 404 });
  const t = await getTranslations("home.kineCall.form");
  return new Response(callIcs(new Date(ms).toISOString(), t("eventTitle")), {
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'attachment; filename="easyphysio.ics"',
      "x-robots-tag": "noindex",
    },
  });
}
