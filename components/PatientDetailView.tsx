// Fiche patient côté kiné — la mise en page seule (app/dashboard/patients/[id]/page.tsx
// calcule tout et fournit le menu « Gérer » et la frise déjà construits ;
// /prototypes/kine-telephone la rend avec des données fictives).
// Téléphone (Philippe, 2026-10-07 : mêmes règles que l'appli patient) : la
// fiche tient dans l'écran — retour + nom + « Gérer » sur une ligne, les trois
// chiffres en trois cases côte à côte, puis la frise qui prend toute la place
// restante (une semaine par écran, voir KineWeekProgramme).

import HintChip from "@/components/HintChip";
import Link from "@/components/AppLink";
import { Activity, AlertTriangle, ArrowDown, ArrowLeft, ArrowUp, CheckCircle2, MessageCircle, Minus } from "lucide-react";
import { useTranslations } from "next-intl";

const TONE_TEXT = { ok: "text-ok", warn: "text-warn", danger: "text-danger", muted: "text-muted" } as const;
const TONE_BG = { ok: "bg-ok-soft text-ok", warn: "bg-warn-soft text-warn", danger: "bg-danger-soft text-danger", muted: "bg-app-bg text-muted" } as const;

function PainDelta({ latest, previous }: { latest: number | null; previous: number | null }) {
  const t = useTranslations("dashboard.patientDetail");
  if (latest === null || previous === null) return <span className="text-xs text-muted">—</span>;
  const d = latest - previous;
  if (d === 0) return <span className="flex items-center gap-1 text-xs text-muted"><Minus className="h-3 w-3" strokeWidth={2} />{t("samePrevious")}</span>;
  return (
    <span className={`flex items-center gap-1 text-xs ${d > 0 ? "text-danger" : "text-ok"}`}>
      {d > 0 ? <ArrowUp className="h-3 w-3" strokeWidth={2} /> : <ArrowDown className="h-3 w-3" strokeWidth={2} />}
      {t("sincePrevious", { n: Math.abs(d) })}
    </span>
  );
}

export interface SeanceNotice {
  kind: "assigned" | "adjusted";
  /** Un e-mail part au patient (au plus un par jour, voir lib/patient/seanceEmail.ts). */
  mailed: boolean;
  /** Ouvre WhatsApp avec le message prêt ; le kiné choisit le contact et envoie. */
  whatsappUrl: string;
}

export interface PatientDetailStats {
  painLatest: number | null;
  painPrevious: number | null;
  adherencePct: number | null;
  adherenceTone: keyof typeof TONE_TEXT;
  adherenceLabel: string | null;
  lastSessionLabel: string;
  /** « 20 min · 5 exercices », ou null. */
  lastSessionDetail: string | null;
}

// Une case de la barre de chiffres : sur ordinateur, libellé + valeur + détail
// sur une ligne ; sur téléphone, libellé au-dessus, valeur dessous, détail masqué.
const STAT_CELL = "flex flex-wrap items-center gap-x-3 gap-y-0.5 px-4 py-2.5 max-sm:flex-col max-sm:items-start max-sm:gap-0 max-sm:px-3 max-sm:py-2";

export default function PatientDetailView({
  name,
  warning,
  exerciseWatch = [],
  exerciseGrid,
  actionsMenu,
  error,
  notice = null,
  stats,
  programme,
}: {
  name: string;
  warning: { label: string; detail: string } | null;
  /** Exercices qui font mal ou que le patient passe (30 derniers jours). */
  exerciseWatch?: { name: string; reason: string }[];
  /** Le bouton « Suivi par exercice » (tableau exercice × séance), construit par la page. */
  exerciseGrid?: React.ReactNode;
  /** Le bouton « Gérer » (PatientActionsMenu), construit par la page. */
  actionsMenu: React.ReactNode;
  error?: string;
  /** Séance qu'on vient d'attribuer ou d'ajuster : confirmation + « Prévenir par WhatsApp ». */
  notice?: SeanceNotice | null;
  stats: PatientDetailStats;
  /** La frise (KineWeekProgramme), construite par la page. */
  programme: React.ReactNode;
}) {
  const s = stats;
  const t = useTranslations("dashboard.patientDetail");
  return (
    <main className="min-h-screen max-sm:flex max-sm:h-[calc(100dvh-var(--phone-chrome))] max-sm:min-h-0 max-sm:flex-col">
      {/* max-w-7xl comme la liste patients (Philippe, 2026-09-09 : « prendre
          toute la place ») — la frise a besoin de largeur. */}
      <div className="relative mx-auto w-full px-6 py-5 max-sm:flex max-sm:min-h-0 max-sm:w-full max-sm:flex-1 max-sm:flex-col max-sm:px-4 max-sm:pb-3 max-sm:pt-1 sm:px-8 sm:py-6 short:sm:py-4">
        <Link href="/dashboard/patients" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink max-sm:hidden"><ArrowLeft className="h-4 w-4" strokeWidth={1.75} />{t("backToList")}</Link>
        {/* En-tête épuré (Philippe, 2026-10-01 : « trop d'information ») :
            le nom, les alertes et « Gérer ». Condition, profil déclaré et
            messages sont dans le menu « Gérer » ; phase et jours d'affilée
            ont été retirés de l'en-tête. */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4 max-sm:mt-0 max-sm:flex-nowrap max-sm:gap-2">
          <Link href="/dashboard/patients" aria-label={t("backToList")} className="-ml-2 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink max-sm:flex">
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </Link>
          <div className="flex flex-wrap items-center gap-3 max-sm:min-w-0 max-sm:flex-1 max-sm:gap-x-2 max-sm:gap-y-1">
            <h1 className="text-2xl font-semibold text-ink max-sm:w-full max-sm:truncate max-sm:text-xl">{name}</h1>
            {/* Alerte programme à côté du nom (Philippe, 2026-09-29) — le
                texte complet reste au survol. */}
            {warning && (
              <HintChip hint={warning.detail} className="inline-flex items-center gap-1.5 rounded-full bg-warn-soft px-3 py-1 text-xs font-medium text-warn max-sm:px-2 max-sm:py-0.5 max-sm:text-[11px]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                {warning.label}
              </HintChip>
            )}
            {/* Exercice à surveiller (suivi par exercice, 2026-11-02). */}
            {exerciseWatch.length > 0 && (
              <HintChip
                hint={exerciseWatch.map((w) => t("watchItem", { name: w.name, reason: w.reason })).join(" · ")}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-danger-soft px-3 py-1 text-xs font-medium text-danger max-sm:px-2 max-sm:py-0.5 max-sm:text-[11px]"
              >
                <Activity className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                <span className="truncate">
                  {exerciseWatch.length === 1
                    ? t("watchItem", { name: exerciseWatch[0].name, reason: exerciseWatch[0].reason })
                    : t("watchCount", { count: exerciseWatch.length })}
                </span>
              </HintChip>
            )}
            {exerciseGrid}
          </div>
          <div className="max-sm:shrink-0 sm:contents">{actionsMenu}</div>
        </div>

        {error && <p className="mt-4 rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger max-sm:mt-2 max-sm:py-2">{error}</p>}
        {/* Sur ordinateur, la confirmation se pose dans l'espace libre à droite de
            « Retour à la liste » : elle n'ajoute aucune hauteur, l'écran tient
            toujours sans défiler. */}
        {notice && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-ok-soft px-4 py-2 text-sm text-ok max-sm:mt-2 max-sm:shrink-0 max-sm:px-3 lg:absolute lg:right-8 lg:top-3 lg:mt-0 lg:py-0.5 lg:pr-0.5 short:lg:top-1.5">
            <p role="status" className="flex min-w-0 items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              {t(notice.mailed ? `${notice.kind}Mailed` : notice.kind)}
            </p>
            <a
              href={notice.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-medium text-ink transition hover:bg-app-bg lg:py-1"
            >
              <MessageCircle className="h-4 w-4 text-ok" strokeWidth={1.75} />
              <span className="max-sm:hidden">{t("notifyWhatsapp")}</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        )}

        {/* Trois stats — une barre fine (valeur + détail sur la même ligne)
            plutôt que trois grandes cases, pour que la frise tienne à l'écran
            sans scroller (Philippe, 2026-09-29). Téléphone : trois cases côte
            à côte. */}
        <div data-hide-when-week-open="" className="mt-4 grid divide-y divide-line rounded-xl border border-line bg-surface max-sm:mt-3 max-sm:shrink-0 max-sm:grid-cols-3 max-sm:divide-x max-sm:divide-y-0 max-sm:rounded-2xl max-sm:border-0 max-sm:shadow-soft sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className={STAT_CELL}>
            <p className="text-xs font-medium text-muted">{t("pain")}</p>
            <p className={`text-lg font-semibold tabular-nums ${s.painLatest !== null && s.painLatest >= 6 ? "text-danger" : "text-ink"}`}>{s.painLatest !== null ? `${s.painLatest}/10` : "—"}</p>
            {s.painLatest !== null && <span className="max-sm:hidden"><PainDelta latest={s.painLatest} previous={s.painPrevious} /></span>}
          </div>
          <div className={STAT_CELL}>
            <p className="text-xs font-medium text-muted">{t("adherence")}</p>
            <p className={`text-lg font-semibold tabular-nums ${TONE_TEXT[s.adherenceTone]}`}>{s.adherencePct !== null ? t("pct", { n: s.adherencePct }) : "—"}</p>
            {s.adherenceLabel && <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium max-sm:hidden ${TONE_BG[s.adherenceTone]}`}>{s.adherenceLabel}</span>}
          </div>
          <div className={STAT_CELL}>
            <p className="text-xs font-medium text-muted"><span className="max-sm:hidden">{t("lastSession")}</span><span className="hidden max-sm:inline">{t("lastShort")}</span></p>
            <p className="text-lg font-semibold text-ink max-sm:truncate max-sm:max-w-full">{s.lastSessionLabel}</p>
            {s.lastSessionDetail && <p className="text-xs text-muted max-sm:hidden">{s.lastSessionDetail}</p>}
          </div>
        </div>

        {/* Frise semaine par semaine — remplace le calendrier mensuel et le
            graphique « Historique douleur » (audit Philippe, 2026-09-09) : une
            semaine avec douleur élevée ressort en rouge directement ici, et
            c'est depuis chaque semaine que le kiné assigne/ajuste la séance.
            Les illustrations de la séance en cours s'affichent directement
            DANS la carte « Cette semaine » de la frise (Philippe, 2026-09-09,
            deuxième retour : « mets-les sur la frise, qu'elle grossisse ») —
            plus de section séparée à faire défiler pour les voir. */}
        <div className="mt-5 w-full min-w-0 short:sm:mt-4 max-sm:mt-4 max-sm:flex max-sm:min-h-0 max-sm:flex-1 max-sm:flex-col">{programme}</div>
      </div>
    </main>
  );
}
