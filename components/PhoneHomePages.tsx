"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";

/**
 * Accueil sur téléphone : une seule partie à la fois. Sans « #… » dans
 * l'adresse, l'écran d'accueil ; avec « /#faq », « /#comparaison »… la partie
 * demandée seule, avec un retour. Le masquage est en CSS (.phone-home,
 * app/globals.css), donc jamais sur ordinateur ni tablette, et la page envoyée
 * à Google garde tout son texte.
 */
export default function PhoneHomePages() {
  const t = useTranslations("home.header");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let shown: Element | null = null;
    let timer: number | undefined;
    const read = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? (document.getElementById(id)?.closest(".phone-home > *") ?? null) : null;
      if (target === shown) return;
      shown?.removeAttribute("data-phone-open");
      target?.setAttribute("data-phone-open", "");
      shown = target;
      document.documentElement.toggleAttribute("data-home-section", !!target);
      setOpen(!!target);
      if (target && window.matchMedia("(width < 40rem)").matches) window.scrollTo({ top: 0, behavior: "instant" });
    };
    // Les liens internes de Next changent l'adresse sans événement « hashchange ».
    const onClick = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(read, 60);
    };
    timer = window.setTimeout(read, 0);
    window.addEventListener("hashchange", read);
    window.addEventListener("popstate", read);
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", read);
      window.removeEventListener("popstate", read);
      document.removeEventListener("click", onClick);
      shown?.removeAttribute("data-phone-open");
      document.documentElement.removeAttribute("data-home-section");
    };
  }, []);

  if (!open) return null;
  return (
    <button
      type="button"
      data-phone-open=""
      onClick={() => window.history.pushState(null, "", window.location.pathname)}
      className="mt-20 inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-300 bg-white pl-3 pr-4 text-sm font-medium text-slate-700 sm:hidden"
    >
      <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      {t("back")}
    </button>
  );
}
