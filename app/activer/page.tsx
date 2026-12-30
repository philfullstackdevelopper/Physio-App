import { getTranslations } from "next-intl/server";
import GoToOffers from "./GoToOffers";

export const metadata = { robots: { index: false, follow: false } };

// Lien de l'e-mail « Votre programme est prêt » (app/patient/suivi/accessEmail.ts).
// Une page à part, jamais ouverte par l'appli (lib/app/appLinks.ts) : les
// offres se choisissent dans le navigateur, puis on revient dans l'appli.
export default async function ActivatePage() {
  const t = await getTranslations("billing.appAccess");
  return (
    <main className="flex min-h-dvh items-center justify-center bg-app-bg p-6">
      <GoToOffers label={t("openOffers")} />
    </main>
  );
}
