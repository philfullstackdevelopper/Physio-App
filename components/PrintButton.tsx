"use client";

import { Printer } from "lucide-react";
import { useTranslations } from "next-intl";

/** Dans l'appli, la page part telle quelle à l'impression du téléphone (mobile/App.tsx). */
function printInApp() {
  const page = document.documentElement.cloneNode(true) as HTMLElement;
  page.querySelectorAll("script").forEach((s) => s.remove());
  page.querySelectorAll("img").forEach((img) => {
    img.removeAttribute("srcset");
    img.setAttribute("loading", "eager");
  });
  page.querySelector("head")?.insertAdjacentHTML("afterbegin", `<base href="${window.location.origin}/">`);
  window.ReactNativeWebView?.postMessage(JSON.stringify({ type: "print", html: `<!doctype html>${page.outerHTML}` }));
}

/** Bouton « Imprimer / enregistrer en PDF » (la boîte d'impression du navigateur propose « Enregistrer au format PDF »). */
export default function PrintButton({ label, mode = "browser" }: { label?: string; mode?: "browser" | "app" | "none" }) {
  const t = useTranslations("billing");
  if (mode === "none") return null;
  return (
    <button
      type="button"
      onClick={() => (mode === "app" ? printInApp() : window.print())}
      className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark print:hidden"
    >
      <Printer className="h-4 w-4" strokeWidth={1.75} />
      {label ?? t("print")}
    </button>
  );
}
