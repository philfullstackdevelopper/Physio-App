import { Smartphone } from "lucide-react";
import { getTranslations } from "next-intl/server";

const primary = "rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700";
const secondary = "rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50";

/** Invitation ouverte dans le navigateur d'un téléphone sans l'appli : la
 *  télécharger, revenir ici, ouvrir l'invitation dedans (compte créé dans l'appli). */
export default async function InstallStep({ store, ticket, browserUrl }: { store: { phone: "ios" | "android"; url: string }; ticket: string; browserUrl: string }) {
  const t = await getTranslations("auth.invitation");
  const tApp = await getTranslations("patient.appli");
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#f6f8fd] px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))]">
      <div className="w-full max-w-sm text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-700">
          <Smartphone className="h-6 w-6" strokeWidth={1.75} aria-hidden />
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">{t("appTitle")}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("appText")}</p>
        <div className="mt-6 flex flex-col gap-3">
          <a href={store.url} className={primary}>{store.phone === "ios" ? tApp("appStore") : tApp("googlePlay")}</a>
          <a href={`easyphysio://invitation?invite=${ticket}`} className={secondary}>{t("appOpen")}</a>
          <a href={browserUrl} className="py-2 text-sm font-medium text-slate-600 underline underline-offset-2">{tApp("continueBrowser")}</a>
        </div>
      </div>
    </main>
  );
}
