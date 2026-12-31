import { CheckCircle2 } from "lucide-react";
import { getTranslations } from "next-intl/server";

export const metadata = { robots: { index: false, follow: false } };

// Fin d'une étape Stripe ouverte depuis l'appli mobile : la personne est dans
// le navigateur du téléphone, sans être connectée. Page publique, sans donnée.
export default async function BackToAppPage() {
  const t = await getTranslations("common.backToApp");
  return (
    <main className="flex min-h-dvh items-center justify-center bg-app-bg p-4">
      <div className="w-full max-w-sm rounded-3xl bg-surface p-8 text-center shadow-soft">
        <CheckCircle2 className="mx-auto h-10 w-10 text-ok" strokeWidth={1.75} />
        <h1 className="mt-3 font-display text-2xl font-semibold text-ink">{t("title")}</h1>
        <p className="mt-2 text-base leading-relaxed text-muted">{t("body")}</p>
      </div>
    </main>
  );
}
