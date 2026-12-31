import QRCode from "qrcode";
import { Smartphone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site";
import type { StoreLinks } from "@/lib/app/storeLinks";

/** « Installer l'appli » : le bon magasin sur téléphone ; sur ordinateur, un QR
 *  code vers /appli, qui ouvre le magasin du téléphone qui le scanne. */
export default async function GetAppView({
  links,
  phone,
  title,
  text,
  continueHref,
}: {
  links: StoreLinks;
  phone: "ios" | "android" | null;
  title: string;
  text: string;
  continueHref: string;
}) {
  const t = await getTranslations("patient.appli");
  const svg = phone ? null : await QRCode.toString(`${siteConfig.url}/appli`, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0f2a5c", light: "#ffffff" } });
  const store = "rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90";
  return (
    <main className="flex min-h-dvh items-center justify-center bg-app-bg p-6 max-sm:min-h-[calc(100dvh-var(--phone-chrome,0px))]">
      <div className="w-full max-w-sm rounded-2xl bg-surface p-6 text-center shadow-soft">
        {!svg && (
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
            <Smartphone className="h-6 w-6" strokeWidth={1.75} aria-hidden />
          </span>
        )}
        <h1 className={`${svg ? "" : "mt-4"} text-xl font-semibold text-ink`}>{title}</h1>
        <p className="mt-2 text-sm text-muted">{text}</p>
        {svg && (
          <>
            <div role="img" aria-label={t("scan")} className="mx-auto mt-4 h-36 w-36 rounded-lg border border-line bg-white p-1 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
            <p className="mt-2 text-sm font-medium text-ink">{t("scan")}</p>
          </>
        )}
        <div className="mt-4 flex flex-col gap-2">
          {links.ios && phone !== "android" && (
            <a href={links.ios} className={store}>
              {t("appStore")}
            </a>
          )}
          {links.android && phone !== "ios" && (
            <a href={links.android} className={store}>
              {t("googlePlay")}
            </a>
          )}
          <a href={continueHref} className="rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink hover:bg-app-bg">
            {t("continueBrowser")}
          </a>
        </div>
      </div>
    </main>
  );
}
