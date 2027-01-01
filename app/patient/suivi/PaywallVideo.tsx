"use client";

import Link from "@/components/AppLink";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/locales";
import { AlertTriangle, Bell, Lock } from "lucide-react";
import LoopVideo from "@/components/LoopVideo";
import SubmitButton from "@/components/SubmitButton";
import {
  FIRST_MONTH_FREE_DAYS,
  FRANCE_PRICING,
  moneyLabel,
  monthlyTotalIn,
  soldOfferIn,
  type CountryPricing,
} from "@/lib/billing/patientPlans";
import { startPlan } from "./actions";

// Paywall patient, direction 2 « le programme en vidéo d'abord » (Philippe,
// 2026-11-04, après le rejet de la version « générique » selon les règles
// anti-slop de taste-skill). Ce que voit TOUT patient juste après avoir
// rejoint son kiné.
//   - Ordinateur : à gauche Jules qui fait l'exercice, toute la hauteur ; à
//     droite le prix.
//   - Téléphone : la vidéo en haut, le prix dessous.
// Un seul prix, sans engagement (Philippe, 2027-01-01, à la place des trois
// formules) : rien à choisir, le total et les deux montants qui le composent.
// Tient sur un écran.
//
// Les vidéos (Philippe, 2026-11-04 : « les exos qui coulissent du haut vers le
// bas … celle où la caméra reste le plus stable ») : deux bandes qui
// descendent à des vitesses différentes, les exercices en salle (filmés
// debout) d'un côté, les exercices au sol de l'autre. Seulement les six
// extraits où la caméra bouge le moins (mesuré avec vidstabdetect de ffmpeg ;
// le Pallof press, ancienne vidéo de cet écran, était le moins stable).
// `label` : clé du nom de l'exercice dans messages/<langue>/billing.json (paywall.clips).
type Clip = { file: string; label: string };
const STANDING: Clip[] = [
  { file: "salle-v-seated-external-rotation-elbow-on-knee", label: "seatedExternalRotation" },
  { file: "salle-v-band-shoulder-external-rotation", label: "bandShoulderExternalRotation" },
  { file: "salle-v-y-balance", label: "yBalance" },
];
const FLOOR: Clip[] = [
  { file: "glute-bridge", label: "gluteBridge" },
  { file: "cat-cow-stretch", label: "catCow" },
  { file: "banded-clamshell", label: "bandedClamshell" },
];

// La liste est doublée et descend d'une demi-hauteur : la boucle ne se voit
// pas. L'espace entre vidéos est un padding (pas un « gap ») pour que les deux
// moitiés aient exactement la même hauteur. Immobile si « réduire les animations ».
function Strip({ clips, tile, motion }: { clips: Clip[]; tile: string; motion: string }) {
  const t = useTranslations("billing.paywall");
  return (
    <div className="h-full overflow-hidden">
      <ul data-loop-group className={`${motion} motion-reduce:[animation:none]`}>
        {[...clips, ...clips].map((c, i) => (
          <li key={i} className="pb-2" aria-hidden={i >= clips.length || undefined}>
            <div className={`overflow-hidden rounded-2xl bg-slate-800 ${tile}`}>
              <LoopVideo
                src={`/videos-demo/${c.file}.mp4`}
                poster={`/videos-demo/${c.file}.jpg`}
                label={t("videoLabel", { label: t(`clips.${c.label}`) })}
                className="h-full w-full object-cover"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "K") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default function PaywallVideo({
  kineName,
  trial,
  trialLength,
  refused,
  error,
  reminderLabel,
  firstChargeLabel,
  programmeReady,
  demo,
  pricing = FRANCE_PRICING,
}: {
  kineName: string;
  trial: boolean;
  /** Durée de l'essai de ce patient, en jours. */
  trialLength: number;
  refused: boolean;
  error?: string;
  /** « 12 nov. » : rappel avant la fin de l'essai. */
  reminderLabel: string;
  /** « 14 nov. » : premier prélèvement. */
  firstChargeLabel: string;
  /** Le kiné a déjà attribué une séance : sinon, pas de « programme prêt ». */
  programmeReady: boolean;
  demo: boolean;
  /** Monnaie et montants du pays du kiné (2026-11-18) ; défaut : France. */
  pricing?: CountryPricing;
}) {
  const offer = soldOfferIn(pricing);
  const kineFree = pricing.kineFollowUp === 0;
  const t = useTranslations("billing.paywall");
  const tf = useTranslations("billing.format");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;
  const eur = (cents: number) => moneyLabel(cents, pricing.currency, locale, (amount) => tf("eur", { amount }));

  return (
    <main className="min-h-dvh bg-slate-950 text-white md:grid md:h-dvh md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Jules fait les exercices : ce que le patient va recevoir. */}
      <div className="relative h-[24dvh] overflow-hidden md:h-full">
        <style>{`@keyframes paywall-descend{from{transform:translateY(-50%)}to{transform:translateY(0)}}`}</style>
        <div className="absolute inset-0 grid grid-cols-[1fr_1.1fr] gap-2 px-2">
          <Strip clips={STANDING} tile="aspect-[9/16]" motion="[animation:paywall-descend_48s_linear_infinite]" />
          <Strip clips={FLOOR} tile="aspect-[4/3]" motion="[animation:paywall-descend_34s_linear_-11s_infinite]" />
        </div>
        {/* Fondu haut et bas ; ordinateur : fondu vers la colonne du prix. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/70 via-transparent to-slate-950 md:to-slate-950/70" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-transparent to-slate-950/70 md:block" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-slate-950/55 py-1 pl-1 pr-3 backdrop-blur-sm sm:left-6 sm:top-6">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-[11px] font-semibold">{initials(kineName)}</span>
          <span className="text-xs font-medium">{t("preparedBy", { kineName })}</span>
        </div>
      </div>

      {/* Le prix */}
      <div className="flex flex-col justify-center px-5 pb-5 max-md:-mt-6 md:px-12 md:py-8 short:md:py-4">
        <form action={demo ? undefined : startPlan} className="relative mx-auto w-full max-w-md">
          <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl short:md:text-2xl">
            {/* (Philippe, 2026-11-06 : audit, on allège) « prêt » seulement si
                le kiné a déjà attribué une séance ; sinon un titre neutre. */}
            {programmeReady ? t("titleReady") : t("titleWith", { kineName })}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {trial ? (trialLength >= FIRST_MONTH_FREE_DAYS ? t("trialSubtitle") : t("trialSubtitleDays", { days: trialLength })) : t("chooseSubtitle")}
          </p>

          {(refused || error) && (
            <p role="alert" className="mt-3 flex items-start gap-2 rounded-xl bg-red-500/15 p-3 text-sm text-red-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              {error ?? t("refused")}
            </p>
          )}

          {/* Un seul prix (Philippe, 2027-01-01) : le total en grand, et dessous
              les deux paiements qui le composent, avec leurs montants. */}
          <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-900/60 p-4 short:md:mt-3 short:md:p-3.5">
            {trial && (
              <p className="text-sm">
                <span className="font-semibold text-emerald-300">{t("todayFree")}</span>{" "}
                <span className="text-slate-300">{t("thenFrom", { first: firstChargeLabel })}</span>
              </p>
            )}
            <p className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold tabular-nums tracking-tight">{eur(monthlyTotalIn(offer, pricing))}</span>
              <span className="text-sm text-slate-400">{t("perMonth")}</span>
            </p>
            <dl className="mt-3 space-y-1.5 border-t border-slate-700 pt-3 text-[13px] leading-snug short:md:mt-2 short:md:pt-2">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">{t("partPlatform")}</dt>
                <dd className="shrink-0 font-semibold tabular-nums">{eur(offer.platformCents)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">{kineFree ? t("partKineFree", { kineName }) : t("partKine", { kineName })}</dt>
                <dd className="shrink-0 font-semibold tabular-nums">{eur(pricing.kineFollowUp)}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-2.5 text-[13px] leading-snug text-slate-300">
            {t("cancelAnytime")} {!kineFree && t("twoPayments")}
          </p>
          {/* Ce que le patient voit est ce qu'il accepte : revérifié par startPlan. */}
          <input type="hidden" name="platform_cents" value={offer.platformCents} />
          <input type="hidden" name="kine_cents" value={pricing.kineFollowUp} />

          {trial && (
            <p className="mt-2 flex items-start gap-2 text-xs text-slate-300">
              <Bell className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" strokeWidth={2} />
              {t("trialLine", { days: trialLength, reminder: reminderLabel, first: firstChargeLabel })}
            </p>
          )}

          <label className="mt-4 flex items-start gap-2.5 text-[11px] leading-snug text-slate-400 short:md:mt-3">
            <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 rounded accent-blue-500" />
            <span>
              {kineFree ? t("consentFree") : t("consent")}{" "}
              <Link href="/cgu" target="_blank" className="underline hover:text-white">
                {t("conditions")}
              </Link>
            </span>
          </label>
          {/* Texte d'acceptation traduit à faire relire : le français fait foi. */}
          {locale !== "fr" && <p className="mt-1.5 text-[11px] leading-snug text-amber-300">{tc("reviewBanner")}</p>}

          <SubmitButton
            pendingText={t("redirecting")}
            className="mt-4 w-full rounded-full bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98] short:md:mt-3"
          >
            {trial ? t("startFree") : t("activate")}
          </SubmitButton>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
            <Lock className="h-3 w-3 shrink-0" strokeWidth={2} />
            {/* « Aucun débit avant le … » : déjà dit dans la ligne de l'essai. */}
            <Link href="/patient/compte" className="hover:text-slate-300 hover:underline">
              {t("myData")}
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
