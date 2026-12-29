import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SubmitButton from "@/components/SubmitButton";
import { reminderStopTarget } from "@/lib/patient/reminderStop";
import { resumeReminders, stopReminders } from "./actions";

// Page ouverte depuis le lien « ne plus recevoir ces rappels » d'un e-mail de
// rappel (patient) ou d'un e-mail automatique (kiné). Sans connexion : le code signé suffit, et la page ne montre rien de
// la personne. Ouvrir la page ne change rien, il faut appuyer sur le bouton.
export async function generateMetadata() {
  const t = await getTranslations("dashboard.sessionReminder");
  return { title: t("pageMetaTitle"), robots: { index: false } };
}
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ etat?: string }>;
};

export default async function ReminderStopPage({ params, searchParams }: Props) {
  const [{ code }, { etat }] = await Promise.all([params, searchParams]);
  const target = reminderStopTarget(code);
  const valid = target !== null;
  const t = await getTranslations(target?.role === "kine" ? "dashboard.kineReminder" : "dashboard.sessionReminder");
  const view = !valid ? "invalid" : etat === "arret" ? "stopped" : etat === "reprise" ? "resumed" : etat === "erreur" ? "error" : "ask";

  const action = view === "stopped" ? resumeReminders : stopReminders;
  const showButton = view === "ask" || view === "stopped" || view === "error";

  return (
    <main className="relative min-h-dvh bg-[#f6f8fd]">
      <div className="absolute right-4 top-4">
        <LanguageSwitcher />
      </div>
      <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6 py-16">
        <Link href="/" className="inline-flex items-center gap-2 self-start text-sm font-semibold">
          <ArrowLeft className="h-4 w-4 text-slate-400" aria-hidden />
          <span>
            <span className="text-slate-900">Easy</span>
            <span className="text-blue-700">Physio</span>
          </span>
        </Link>
        <div role="status" className="mt-6">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900">{t(`${view}Title`)}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{t(`${view}Text`)}</p>
        </div>
        {showButton && (
          <form action={action.bind(null, code)} className="mt-6">
            <SubmitButton
              pendingText={t("pending")}
              className="w-full rounded-full bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
            >
              {view === "stopped" ? t("resumeButton") : t("stopButton")}
            </SubmitButton>
          </form>
        )}
      </div>
    </main>
  );
}
