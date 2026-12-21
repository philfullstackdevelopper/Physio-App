import Link from "@/components/AppLink";
import { useLocale, useTranslations } from "next-intl";
import { Activity, ArrowDown, ArrowRight, ArrowUp, LineChart, MapPin, TrendingUp } from "lucide-react";
import { adherenceLabel, adherenceTone } from "@/lib/exercise/adherence";
import type { buildPainSeries } from "@/lib/dashboard/painHistory";
import FillPainChart from "@/components/FillPainChart";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";

// Affichage seul de « Mes progrès » (les données viennent de page.tsx) —
// séparé pour pouvoir le prévisualiser avec des données fictives sans
// connexion (/prototypes/patient-ecrans?ecran=progres), audit des formats
// d'écran du 2026-10-10.

const TONE_BG = { ok: "bg-ok-soft text-ok", warn: "bg-warn-soft text-warn", danger: "bg-danger-soft text-danger", muted: "bg-app-bg text-muted" } as const;

// Téléphone (Philippe, 2026-10-06, maquette fournie) : chaque tuile a son
// icône dans une pastille de couleur ; pour l'adhérence, un petit anneau qui
// montre le même pourcentage que le chiffre. Rien de nouveau, juste lisible.
function AdherenceRing({ pct }: { pct: number | null }) {
  const c = 2 * Math.PI * 13;
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 -rotate-90" aria-hidden>
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="4" className="text-ok-soft" />
      <circle
        cx="16"
        cy="16"
        r="13"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        className="text-ok"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - Math.min(Math.max(pct ?? 0, 0), 100) / 100)}
      />
    </svg>
  );
}

const PHONE_TILE = "max-sm:rounded-2xl max-sm:border-0 max-sm:shadow-soft";

export default function ProgresView({
  conditionName,
  hasPain,
  phoneTileCount,
  adherenceNow,
  adherenceDelta,
  painAvgNow,
  painDelta,
  pain,
}: {
  conditionName: string | null;
  /** Au moins une douleur notée sur 30 jours. */
  hasPain: boolean;
  /** Nombre de tuiles qui ont un chiffre (téléphone : les autres sont masquées). */
  phoneTileCount: number;
  adherenceNow: { pct: number | null; done: number; expected: number };
  adherenceDelta: number | null;
  painAvgNow: number | null;
  painDelta: number | null;
  pain: ReturnType<typeof buildPainSeries>;
}) {
  const t = useTranslations("patient.progress");
  const tAdh = useTranslations("exercise.adherence");
  // Douleur avec la virgule décimale en français (« 3,4 »), le point en anglais.
  const oneDecimal = new Intl.NumberFormat(intlTag(useLocale() as Locale), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return (
    // Téléphone (Philippe, 2026-10-04 : « no scrolling at all ») : les 3
    // chiffres côte à côte, phrases longues masquées, « Zone concernée »
    // ramenée à une ligne sous le titre. Dès sm : inchangé.
    <main className="p-4 pt-5 max-sm:flex max-sm:pt-2 max-sm:min-h-[calc(100dvh-var(--phone-chrome))] max-sm:flex-col sm:min-h-screen sm:p-8">
      <div className="mx-auto max-w-5xl max-sm:flex max-sm:w-full max-sm:flex-1 max-sm:flex-col">
        <h1 className="text-2xl font-semibold text-ink">{t("title")}</h1>
        <p className="mt-1 text-sm text-muted max-sm:mt-0.5">
          {t("subtitle")}
          {conditionName && <span className="sm:hidden"> {t("zoneLine", { name: conditionName })}</span>}
        </p>
        {/* Téléphone sans douleur enregistrée : la carte du graphique (seul lien
            vers l'historique) est masquée — on garde l'accès ici (Philippe,
            2026-10-07). Dès sm : rien de nouveau. */}
        {!hasPain && (
          <Link
            href="/patient/historique"
            className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline sm:hidden"
          >
            {t("history")}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        )}

        {/* Téléphone : aucune donnée encore → une phrase au lieu de tuiles « — »
            (Philippe, 2026-10-06 : « don't add stats if there are none »). */}
        {phoneTileCount === 0 && !hasPain && (
          <div className="mt-3 flex flex-1 flex-col items-center justify-center rounded-2xl bg-surface p-6 text-center shadow-soft sm:hidden">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
              <LineChart className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <p className="mt-3 text-base font-semibold text-ink">{t("emptyTitle")}</p>
            <p className="mt-1 text-sm text-muted">{t("emptyText")}</p>
          </div>
        )}

        <div
          className={`mt-4 grid grid-cols-3 gap-2 max-sm:mt-3 sm:mt-6 sm:gap-4 ${
            phoneTileCount === 0 ? "max-sm:hidden" : phoneTileCount === 1 ? "max-sm:grid-cols-1" : phoneTileCount === 2 ? "max-sm:grid-cols-2" : ""
          }`}
        >
          <div className={`rounded-xl border border-line bg-surface p-3 shadow-sm sm:p-4 ${PHONE_TILE} ${adherenceNow.pct === null ? "max-sm:hidden" : ""}`}>
            <span className="mb-2 block sm:hidden">
              <AdherenceRing pct={adherenceNow.pct} />
            </span>
            <p className="text-xs font-medium text-muted">{t("adherence")}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-ink sm:text-2xl">{adherenceNow.pct !== null ? `${adherenceNow.pct}%` : "—"}</p>
            {adherenceNow.pct !== null && (
              <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${TONE_BG[adherenceTone(adherenceNow.pct)]}`}>
                {adherenceLabel(adherenceNow.pct, tAdh)}
              </span>
            )}
            <p className="mt-1 text-xs text-muted sm:hidden">
              {t("adherenceShort", { done: adherenceNow.done, expected: adherenceNow.expected })}
            </p>
            <p className="mt-1 hidden text-xs text-muted sm:block">
              {t("adherenceLong", { done: adherenceNow.done, expected: adherenceNow.expected })}
            </p>
          </div>
          <div className={`rounded-xl border border-line bg-surface p-3 shadow-sm sm:p-4 ${PHONE_TILE} ${painAvgNow === null ? "max-sm:hidden" : ""}`}>
            <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-brand sm:hidden">
              <Activity className="h-4 w-4" strokeWidth={2} />
            </span>
            <p className="text-xs font-medium text-muted">
              <span className="sm:hidden">{t("pain")}</span>
              <span className="hidden sm:inline">{t("painAvg")}</span>
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-ink sm:text-2xl">{painAvgNow !== null ? (
                <>
                  {oneDecimal.format(painAvgNow)}
                  <span className="max-sm:text-sm max-sm:font-medium max-sm:text-muted">/10</span>
                </>
              ) : (
                "—"
              )}</p>
            {painDelta !== null && (
              <p className={`mt-1 flex items-center gap-0.5 text-xs sm:block ${painDelta <= 0 ? "text-ok" : "text-danger"}`}>
                {painDelta <= 0 ? (
                  <ArrowDown className="h-3 w-3 sm:hidden" strokeWidth={2.5} />
                ) : (
                  <ArrowUp className="h-3 w-3 sm:hidden" strokeWidth={2.5} />
                )}
                {painDelta <= 0 ? "" : "+"}
                {oneDecimal.format(painDelta)}
                <span className="hidden sm:inline"> {t("vsPrevious")}</span>
              </p>
            )}
          </div>
          <div className={`rounded-xl border border-line bg-surface p-3 shadow-sm sm:p-4 ${PHONE_TILE} ${adherenceDelta === null ? "max-sm:hidden" : ""}`}>
            <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-violet-soft text-violet sm:hidden">
              <TrendingUp className="h-4 w-4" strokeWidth={2} />
            </span>
            <p className="text-xs font-medium text-muted">
              <span className="sm:hidden">{t("trend")}</span>
              <span className="hidden sm:inline">{t("trendLong")}</span>
            </p>
            <p className={`mt-1 text-xl font-semibold sm:text-2xl tabular-nums ${adherenceDelta !== null && adherenceDelta >= 0 ? "text-ok" : "text-ink"}`}>
              {adherenceDelta !== null ? `${adherenceDelta >= 0 ? "+" : ""}${adherenceDelta}%` : "—"}
            </p>
            <p className="mt-1 text-xs text-muted">
              <span className="sm:hidden">{t("vs28Short")}</span>
              <span className="hidden sm:inline">{t("vs28")}</span>
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-6 max-sm:mt-3 max-sm:flex max-sm:flex-1 max-sm:flex-col sm:mt-6 lg:grid-cols-[1fr_320px]">
          <section
            className={`rounded-2xl border border-line bg-surface p-4 shadow-sm max-sm:flex max-sm:flex-1 max-sm:flex-col max-sm:border-0 max-sm:shadow-soft sm:p-5 ${
              hasPain ? "" : "max-sm:hidden"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-semibold text-ink sm:text-lg">
                <LineChart className="h-4 w-4 text-brand sm:hidden" strokeWidth={2} />
                {t("painEvolution")}
              </h2>
              <Link href="/patient/historique" className="flex shrink-0 items-center gap-1 text-sm font-medium text-brand hover:underline">
                <span className="sm:hidden">{t("history")}</span>
                <span className="hidden sm:inline">{t("fullHistory")}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>
            {/* Une phrase pour lire la courbe sans connaître les graphiques
                (Philippe, 2026-11-08 : appli plus simple pour un patient de 60 ans). */}
            {pain.points.length > 0 && (
              <p className="mt-2 rounded-lg bg-brand-soft px-3 py-1 text-xs text-ink/80">{t("painCaption")}</p>
            )}
            <div className="mt-2 max-sm:flex max-sm:flex-1 max-sm:flex-col">
              <FillPainChart series={pain} />
            </div>
          </section>

          {conditionName && (
            <section className="hidden rounded-2xl border border-line bg-surface p-5 shadow-sm sm:block">
              <h2 className="flex items-center gap-1.5 text-lg font-semibold text-ink">
                <MapPin className="h-4 w-4 text-brand" strokeWidth={1.75} />
                {t("zone")}
              </h2>
              <p className="mt-3 text-sm text-ink">{conditionName}</p>
              <p className="mt-1 text-xs text-muted">{t("zoneNote")}</p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
