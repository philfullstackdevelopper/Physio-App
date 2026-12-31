"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { connectOnboardingUrl } from "@/app/dashboard/connect/actions";

/** « Activer les paiements » dans l'appli mobile (31/12/2026). Une redirection
 *  serveur vers Stripe gelait l'écran resté derrière : Next.js attend un
 *  changement de page qui n'a jamais lieu, l'appli ouvrant Stripe dans le
 *  navigateur du téléphone. Ici on demande l'adresse, puis on l'ouvre. */
export default function AppConnectButton({ label }: { label: string }) {
  const t = useTranslations("billing.facturation.connect");
  const [pending, start] = useTransition();
  const [opened, setOpened] = useState(false);
  return (
    <div className="space-y-2">
      {opened && (
        // Navigation complète : vérifie le compte auprès de Stripe puis réaffiche la page.
        <a href="/dashboard/connect/return" className="flex w-full items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white">
          {t("finished")}
        </a>
      )}
      <button
        type="button"
        disabled={pending}
        aria-busy={pending}
        onClick={() =>
          start(async () => {
            const url = await connectOnboardingUrl();
            if (!url) return;
            setOpened(true);
            window.location.href = url;
          })
        }
        className={`w-full rounded-xl px-4 py-2 text-sm font-medium transition disabled:opacity-70 ${opened ? "border border-brand text-brand" : "bg-brand text-white"}`}
      >
        {pending ? t("redirecting") : label}
      </button>
    </div>
  );
}
