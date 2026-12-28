import {
  Activity,
  Check,
  Minus,
  FileText,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/Logo";
import RevealGroup, { RevealItem } from "@/components/RevealGroup";

// "Ce qui change vraiment pour le patient": a 3-column matrix (EasyPhysio
// vs. une appli fitness généraliste vs. rien du tout), one row per critère.
// Layout borrowed from a classic SaaS "comparison grid" pattern, restyled
// in the site's own blue/emerald/slate palette.

type Status = "yes" | "partial" | "no";

// EasyPhysio n'a pas d'icône générique : il affiche le vrai logo (LogoMark).
// Libellés : messages/<langue>/home.json (home.comparison).
const COLUMNS: { name: string; sub: string; icon?: LucideIcon; highlight?: boolean }[] = [
  { name: "easy", sub: "easySub", highlight: true },
  { name: "fitness", sub: "fitnessSub", icon: Activity },
  // « Feuille papier » (2026-10-10) : c'est la vraie alternative d'un cabinet,
  // et celle dont parle le titre de la section — plus parlant que « Rien ».
  { name: "paper", sub: "paperSub", icon: FileText },
];

const ROWS: { label: string; values: [Status, Status, Status] }[] = [
  { label: "rowDemos", values: ["yes", "partial", "partial"] },
  { label: "rowTracking", values: ["yes", "no", "no"] },
  { label: "rowPain", values: ["yes", "no", "no"] },
  { label: "rowRemote", values: ["yes", "no", "no"] },
];

// Pas de pastilles colorées (2026-12-28) : le signe seul, assez foncé pour être lu.
function StatusIcon({ value }: { value: Status }) {
  if (value === "yes") return <Check className="h-5 w-5 text-emerald-700" strokeWidth={2.5} aria-hidden />;
  if (value === "partial") return <Minus className="h-5 w-5 text-slate-500" strokeWidth={2} aria-hidden />;
  return <X className="h-5 w-5 text-slate-400" strokeWidth={2} aria-hidden />;
}

export default function ComparisonTable() {
  const t = useTranslations("home.comparison");
  return (
    <div className="overflow-x-auto">
      {/* Téléphone : les 4 colonnes tiennent dans la largeur de l'écran, sans
          défilement horizontal (Philippe, 2026-10-10) — textes et marges
          resserrés sous sm ; dès sm, largeur minimale inchangée. */}
      <div className="rounded-2xl border border-slate-200 bg-white p-2 max-sm:p-1.5 sm:min-w-[640px] sm:p-3">
        {/* Header row: label column + 3 product columns */}
        <div className="grid grid-cols-[1.3fr_1fr_1fr_1fr] items-end gap-2 px-4 pb-6 pt-8 max-sm:gap-1 max-sm:px-1 max-sm:pb-4 sm:gap-4 sm:px-6 sm:short:pb-3 sm:short:pt-7">
          <span />
          {COLUMNS.map((col) => (
            <div key={col.name} className="relative flex flex-col items-center text-center">
              {/* Colonne EasyPhysio : la vraie icône et le mot-symbole de la
                  marque (Philippe, 2026-10-07 : « use my logo / visual
                  identity »), pas une icône générique. */}
              {col.highlight ? (
                <LogoMark size={40} />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center text-slate-500">
                  {col.icon && <col.icon className="h-6 w-6" strokeWidth={1.5} />}
                </span>
              )}
              {col.highlight ? (
                <p className="mt-2 text-sm leading-tight tracking-[-0.02em] max-sm:text-xs text-[#0f2a5c]" style={{ fontFamily: "var(--font-brand)" }}>
                  <span className="font-extrabold">Easy</span>
                  <span className="font-medium">Physio</span>
                </p>
              ) : (
                <p className="mt-2 text-sm font-semibold leading-tight text-slate-700 max-sm:text-[11px]">{t(col.name)}</p>
              )}
              <p className="mt-0.5 text-xs text-slate-500 max-sm:text-[10px] max-sm:leading-tight">{t(col.sub)}</p>
            </div>
          ))}
        </div>

        <RevealGroup className="px-2 max-sm:px-0 sm:px-3">
          {ROWS.map((row) => (
            <RevealItem
              key={row.label}
              className="grid grid-cols-[1.3fr_1fr_1fr_1fr] items-center gap-2 border-t border-slate-200 px-2 py-3.5 max-sm:gap-1 max-sm:py-3 sm:short:py-3 sm:gap-4 sm:px-4"
            >
              <p className="text-sm leading-snug text-slate-700 max-sm:text-xs">{t(row.label)}</p>
              {row.values.map((value, i) => (
                <div key={i} className="flex justify-center">
                  <StatusIcon value={value} />
                </div>
              ))}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}
