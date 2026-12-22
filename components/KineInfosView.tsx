// Onglet « Mes informations » du kiné sur téléphone (Philippe, 2026-10-08) :
// la 4e case de la barre du bas ouvre de grandes cases cliquables — Séances,
// Exercices, Revenus. Ces pages gardent l'onglet allumé (DashboardSidebar).
// La déconnexion est dans la bulle du nom, en haut à droite de chaque écran.
// Sur ordinateur, ces destinations restent dans la barre latérale ; la page
// existe aussi mais n'y est pas listée.

import Link from "@/components/AppLink";
import type { ReactNode } from "react";
import { Building2, ChevronRight, Dumbbell, ListChecks, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { initials } from "@/lib/format/initials";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import InstallAppButton from "@/components/InstallAppButton";

// `key` = clé de dashboard.infos (titre et sous-titre de chaque case).
const TILES = [
  { href: "/dashboard/seances", key: "sessions", icon: Dumbbell, tone: "bg-brand-soft text-brand" },
  { href: "/dashboard/exercises", key: "exercises", icon: ListChecks, tone: "bg-violet-soft text-violet" },
  { href: "/dashboard/facturation", key: "billing", icon: Wallet, tone: "bg-ok-soft text-ok" },
  { href: "/dashboard/cabinet", key: "cabinet", icon: Building2, tone: "bg-warn-soft text-warn" },
];

export default function KineInfosView({
  instructorName,
  nameEditor,
  footer,
  cabinet,
}: {
  instructorName: string | null;
  /** « Votre nom », modifiable (2026-11-16) — absent dans la démo. */
  nameEditor?: ReactNode;
  footer?: ReactNode;
  /** Son cabinet ; `null` = aucun, on l'invite à en rejoindre un. Absent dans la démo. */
  cabinet?: { name: string; pending: boolean; requests: number } | null;
}) {
  const tr = useTranslations("dashboard.infos");
  // Sans cabinet, la case passe en premier et dit quoi faire : l'inscription
  // ne demande plus le cabinet (Philippe, 2026-12-22).
  const tiles = cabinet === null ? [...TILES].sort((a, b) => Number(b.key === "cabinet") - Number(a.key === "cabinet")) : TILES;
  const textFor = (key: string) => {
    if (key !== "cabinet" || cabinet === undefined) return { label: tr(`${key}.label`), hint: tr(`${key}.hint`) };
    if (cabinet === null) return { label: tr("cabinet.joinLabel"), hint: tr("cabinet.joinHint") };
    return {
      label: tr("cabinet.label"),
      hint: cabinet.pending
        ? tr("cabinet.pendingHint", { name: cabinet.name })
        : cabinet.requests > 0
          ? tr("cabinet.requestsHint", { count: cabinet.requests })
          : cabinet.name,
    };
  };
  return (
    <main className="min-h-screen max-sm:min-h-0">
      <div className="mx-auto max-w-xl sm:max-w-none px-4 pb-4 pt-2 sm:px-8 sm:py-6">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-base font-semibold text-brand">
            {initials(instructorName)}
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold text-ink">{tr("title")}</h1>
            <p className="truncate text-sm text-muted">{instructorName ?? tr("physio")}</p>
          </div>
        </div>

        <nav aria-label={tr("title")} className="mt-5 flex flex-col gap-3 sm:grid sm:grid-cols-2">
          {tiles.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="flex items-center gap-4 rounded-2xl bg-surface p-5 shadow-soft transition-transform duration-150 active:scale-[0.98]"
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${t.tone}`}>
                <t.icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold text-ink">{textFor(t.key).label}</span>
                <span className="mt-0.5 block text-sm text-muted">{textFor(t.key).hint}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-muted" strokeWidth={1.75} />
            </Link>
          ))}
        </nav>
        {nameEditor}
        {/* Langue de l'interface (Philippe, 2026-11-06) : une ligne compacte,
            la page tient toujours sur un écran. */}
        <div className="mt-3 divide-y divide-line rounded-2xl bg-surface shadow-soft">
          {/* Installer l'appli sur l'écran d'accueil (Philippe, 2026-11-16),
              téléphone seulement ; absente si déjà ouverte depuis son icône. */}
          <div className="sm:hidden">
            <InstallAppButton
              className="flex w-full items-center gap-3 px-5 py-3 text-left"
              iconClassName="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-app-bg text-ink"
            />
          </div>
          <div className="px-5 py-3">
            <LanguageSwitcher variant="row" />
          </div>
        </div>
        {footer}
      </div>
    </main>
  );
}
