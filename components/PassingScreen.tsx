import { useTranslations } from "next-intl";
import { LogoLockup } from "@/components/Logo";
import Spinner from "@/components/Spinner";

// Écran de passage après l'inscription ou la connexion : même fond et logo à la
// même place que components/AuthFrame.tsx, pour ne plus donner l'impression
// d'une page cassée entre deux écrans (Philippe, 2026-12-28).
export default function PassingScreen({ signup = false, children }: { signup?: boolean; children?: React.ReactNode }) {
  const t = useTranslations("auth.redirect");
  return (
    <main className="flex min-h-dvh flex-col bg-[#f6f8fd] pt-[env(safe-area-inset-top)]">
      <header className="flex h-14 shrink-0 items-center px-4 lg:px-8">
        <LogoLockup height={28} />
      </header>
      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-14 text-center">
        <Spinner />
        <p className="text-[15px] font-medium text-slate-700">{t(signup ? "preparing" : "signingIn")}</p>
        {children}
      </div>
    </main>
  );
}
