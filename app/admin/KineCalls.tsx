import { PhoneCall } from "lucide-react";
import type { KineCallRow } from "@/lib/db/admin";
import { callDate, callTime } from "@/lib/kineCalls";
import SubmitButton from "@/components/SubmitButton";
import { callDone, disconnectAgenda, removeCall } from "./callActions";

// Premiers appels réservés sur /kine (migration 0104) : à passer d'abord, dans
// l'ordre, puis ceux déjà passés. Google Agenda se relie ici (lib/googleAgenda.ts).
export type AgendaState = "missing" | "off" | "on" | "broken";

const NOTICE: Record<string, string> = {
  echec: "Google Agenda n'est pas relié. Recommence, en cochant bien la case de l'agenda sur la page de Google.",
  annulation: "Google n'a pas répondu : l'appel n'a pas été supprimé. Réessaie dans un instant.",
};

export default function KineCalls({ rows, agenda, notice }: { rows: KineCallRow[]; agenda: AgendaState; notice?: string }) {
  return (
    <section id="appels" className="mt-12 scroll-mt-6">
      <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-slate-900">
        <PhoneCall className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
        Appels réservés
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        {rows.length === 0
          ? "Aucun appel réservé pour l'instant sur easyphysio.fr/kine."
          : "Réservés sur easyphysio.fr/kine, à l'heure de Paris. Supprimer un appel remet son heure à disposition" +
            (agenda === "on" ? " et l'annule dans ton agenda ; Google prévient le kiné." : " ; le kiné n'est pas prévenu.")}
      </p>
      {notice && NOTICE[notice] && (
        <p role="alert" className="mt-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          {NOTICE[notice]}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
        {agenda === "missing" && <p>Google Agenda : il manque les deux identifiants Google dans Scalingo.</p>}
        {agenda === "off" && <p>Google Agenda n&apos;est pas relié : pas de lien Meet ni d&apos;invitation automatique.</p>}
        {agenda === "broken" && <p className="text-red-700">Google Agenda ne répond plus : relie-le de nouveau.</p>}
        {agenda === "on" && (
          <>
            <p>Google Agenda est relié : lien Meet et invitation automatiques.</p>
            <form action={disconnectAgenda}>
              <SubmitButton pendingText="Déconnecter" className="text-xs font-medium text-slate-500 underline-offset-2 hover:text-red-600 hover:underline">
                Déconnecter
              </SubmitButton>
            </form>
          </>
        )}
        {(agenda === "off" || agenda === "broken") && (
          // Lien simple : la page suivante est chez Google.
          <a href="/admin/google" className="rounded-xl bg-blue-600 px-3 py-1.5 font-medium text-white hover:bg-blue-700">
            Relier mon Google Agenda
          </a>
        )}
      </div>
      {rows.length > 0 && (
        <ul className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm">
          {rows.map((r) => {
            const iso = new Date(r.slot).toISOString();
            return (
              <li key={r.id} className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 ${r.called_at ? "opacity-60" : ""}`}>
                <div className="min-w-0 text-sm">
                  <p className="font-semibold text-slate-900">
                    {callDate(iso, "fr")} à {callTime(iso, "fr")}
                  </p>
                  <p className="break-all">
                    <a href={`tel:${r.phone}`} className="font-medium text-blue-700 hover:underline">
                      {r.phone}
                    </a>
                    {", "}
                    <a href={`mailto:${r.email}`} className="hover:underline">
                      {r.email}
                    </a>
                  </p>
                  <p className="text-xs text-slate-500">
                    Venu de : {r.source}
                    {r.locale === "en" && ", en anglais"}
                    {r.called_at && ". Appel passé"}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  {!r.called_at && (
                    <form action={callDone}>
                      <input type="hidden" name="id" value={r.id} />
                      <SubmitButton pendingText="Appel passé" className="rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                        Appel passé
                      </SubmitButton>
                    </form>
                  )}
                  <form action={removeCall}>
                    <input type="hidden" name="id" value={r.id} />
                    <SubmitButton pendingText="Supprimer" className="text-xs font-medium text-slate-500 underline-offset-2 hover:text-red-600 hover:underline">
                      Supprimer
                    </SubmitButton>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
