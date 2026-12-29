import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
export default function AuthFrame({ title, subtitle, back = true, children }: { title?: string; subtitle?: string; back?: boolean; children: React.ReactNode }) {
  const t = useTranslations("auth.shared");
  return (
    <main className="flex min-h-dvh flex-col bg-[#f6f8fd] pt-[env(safe-area-inset-top)]">
      <header className="flex h-14 shrink-0 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-1">
          {back && (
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
        <LanguageSwitcher />
      </header>

      <div className="grid flex-1 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col lg:justify-center lg:px-12">
          <ExerciseRibbon />
          <div className="auth-in mx-auto w-full max-w-[22.5rem] px-5 pb-5 pt-5 short:pt-3 lg:px-0 lg:short:py-1">
            {title && <h1 className="text-balance text-center text-[1.625rem] font-semibold leading-tight tracking-[-0.02em] text-slate-900">{title}</h1>}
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
