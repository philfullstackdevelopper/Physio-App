import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import { useTranslations } from "next-intl";
import ExerciseRibbon from "@/components/ExerciseRibbon";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import LoginExerciseShowcase from "@/components/LoginExerciseShowcase";
import { LogoLockup } from "@/components/Logo";

// Cadre commun de la connexion et des écrans d'inscription kiné (Philippe,
// 2026-12-22) : UN seul fond clair, le formulaire posé directement dessus (pas
// de carte), et du mouvement avec les vrais exercices — colonnes qui défilent
// à droite sur ordinateur, ruban au-dessus du formulaire sur téléphone. La
// version à moitié bleu marine a été essayée et refusée (« two different
// colours, kind of weird »).
export default function AuthFrame({ title, subtitle, back = true, exit, children }: { title?: string; subtitle?: string; back?: boolean; /** Ouvert depuis la démo : une croix y ramène, à la place de la flèche et du choix de langue. */ exit?: { label: string; onClick: () => void }; children: React.ReactNode }) {
  const t = useTranslations("auth.shared");
  return (
    <main className={`flex min-h-dvh flex-col bg-[#f6f8fd] pt-[env(safe-area-inset-top)] ${exit ? "demo-signup-screen" : ""}`}>
      <header className="flex h-14 shrink-0 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-1">
          {back && !exit && (
            <Link
              href="/"
              prefetch
              aria-label={t("back")}
              title={t("back")}
              className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-white hover:text-slate-900"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
            </Link>
          )}
          <LogoLockup height={28} />
        </div>
        {exit ? (
          <button
            type="button"
            onClick={exit.onClick}
            className="relative z-10 flex h-10 items-center gap-2 rounded-full bg-white pl-4 pr-3 text-sm font-medium text-slate-600 shadow-sm ring-1 ring-slate-200/70 transition-colors hover:text-slate-900"
          >
            {exit.label}
            <X aria-hidden className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} />
          </button>
        ) : (
          <LanguageSwitcher />
        )}
      </header>

      <div className="grid flex-1 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col lg:justify-center lg:px-12">
          <ExerciseRibbon />
          <div className="auth-in mx-auto w-full max-w-[22.5rem] px-5 pb-5 pt-5 short:pt-3 lg:px-0 lg:short:py-1">
            {title && <h1 className="whitespace-pre-line text-balance text-center text-[1.625rem] font-semibold leading-tight tracking-[-0.02em] text-slate-900">{title}</h1>}
            {subtitle && <p className="mt-1.5 text-balance text-center text-[15px] leading-snug text-slate-600 short:mt-1 short:text-sm">{subtitle}</p>}
            {children}
          </div>
        </div>
        <div className="hidden px-12 lg:sticky lg:top-0 lg:-mt-14 lg:block lg:h-dvh lg:pt-14 xl:px-16">
          <div className="mx-auto h-full max-w-lg">
            <LoginExerciseShowcase />
          </div>
        </div>
      </div>
    </main>
  );
}
