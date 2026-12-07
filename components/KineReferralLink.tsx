"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Share2 } from "lucide-react";
import { KINE_REFERRAL_PATH, KINE_REFERRAL_URL } from "@/lib/analytics/referral";

// « Vous êtes kiné ? EasyPhysio est gratuit pour vous » (2026-12-07, boucle
// patient → kiné du rapport « Canaux mondiaux kinés 2026-12 », point 3).
// Discret, dans les paramètres du patient : il peut le montrer ou le
// transmettre à un kiné. Pas de bandeau, pas de fenêtre, rien de « jeu ».
// Le lien porte ?ref=app-patient (aucune donnée personnelle) ; l'accueil le
// compte dans PostHog (components/ReferralTracker.tsx).
// - variant « line » (ordinateur / tablette) : une ligne sous les liens du bas.
// - variant « stacked » (téléphone) : deux lignes courtes à droite du titre,
//   sans ajouter de hauteur à l'écran (il tient déjà pile).
// - « Partager » apparaît si le téléphone sait partager (navigator.share).
// - Appli mobile : les pages vitrine n'y existent pas (proxy.ts) ; seul le
//   partage reste, s'il est disponible.

const noop = () => () => {};
const canShare = () => typeof navigator !== "undefined" && typeof navigator.share === "function";

export default function KineReferralLink({
  inApp = false,
  variant = "line",
  className = "",
}: {
  inApp?: boolean;
  variant?: "line" | "stacked";
  className?: string;
}) {
  const t = useTranslations("patient.compte");
  const share = useSyncExternalStore(noop, canShare, () => false);

  if (inApp && !share) return null;

  async function onShare() {
    try {
      await navigator.share({ text: t("kineReferralShareText", { url: KINE_REFERRAL_URL }) });
    } catch {
      // Partage annulé : rien à faire.
    }
  }

  if (variant === "stacked") {
    const lines = (
      <span className="block text-right text-xs leading-4 text-muted">
        <span className="block">{t("kineReferralQuestion")}</span>
        <span className="block font-medium text-brand">{t("kineReferralFree")}</span>
      </span>
    );
    return (
      <div className={`flex shrink-0 items-center gap-2 ${className}`}>
        {inApp ? (
          <button type="button" onClick={onShare}>{lines}</button>
        ) : (
          <a href={KINE_REFERRAL_PATH}>{lines}</a>
        )}
        {share && (
          <button
            type="button"
            onClick={onShare}
            aria-label={t("kineReferralShare")}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-brand shadow-soft"
          >
            <Share2 className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
      </div>
    );
  }

  return (
    <p className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted sm:text-sm ${className}`}>
      {inApp ? (
        <span>{t("kineReferral")}</span>
      ) : (
        <a href={KINE_REFERRAL_PATH} className="inline-flex items-center gap-1 hover:text-ink hover:underline">
          {t("kineReferral")}
          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
        </a>
      )}
      {share && (
        <button type="button" onClick={onShare} className="inline-flex items-center gap-1 font-medium text-brand hover:underline">
          <Share2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          {t("kineReferralShare")}
        </button>
      )}
    </p>
  );
}
