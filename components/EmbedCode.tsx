"use client";

import { localizedHref } from "@/lib/i18n/localizedPaths";
import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

// « Intégrer ce calculateur sur votre site » (SEO, 2026-12-15) : sous chaque
// calculateur d'un guide. Le code contient le cadre (/embed/<outil>), un lien
// « EasyPhysio » vers le guide (nom de marque, pas de mot-clé : un lien
// d'outil intégré bourré de mots-clés est pénalisé par Google), et un petit
// script qui ajuste la hauteur du cadre (components/EmbedHeight.tsx).

const SITE = "https://easyphysio.fr";
const HEIGHT = { fami: 760, refund: 620, cotation: 980, carpimko: 700 } as const;

export default function EmbedCode({ tool, slug, title }: { tool: keyof typeof HEIGHT; slug: string; title: string }) {
  const t = useTranslations("home.guides.tools.embed");
  const en = useLocale() === "en";
  const [copied, setCopied] = useState(false);
  const src = `${SITE}${en ? "/en" : ""}/embed/${tool}`;
  const guide = `${SITE}${localizedHref(`/guides/${slug}`, en ? "en" : "fr")}`;
  const safeTitle = title.replace(/"/g, "&quot;");
  const code = [
    `<iframe src="${src}" title="${safeTitle}" width="100%" height="${HEIGHT[tool]}" style="border:0;max-width:720px" loading="lazy"></iframe>`,
    `<p style="font-size:13px">${t("credit")} : <a href="${guide}">EasyPhysio</a></p>`,
    `<script>window.addEventListener("message",function(e){if(e.origin!=="${SITE}"||!e.data||!e.data.easyphysioHeight)return;document.querySelectorAll('iframe[src^="${SITE}"]').forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.easyphysioHeight+"px"})});</script>`,
  ].join("\n");

  return (
    <details className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
      <summary className="flex cursor-pointer items-center gap-2 font-medium text-slate-900">
        <Code2 className="h-4 w-4 text-blue-600" strokeWidth={2} />
        {t("title")}
      </summary>
      <p className="mt-3 leading-relaxed">{t("intro")}</p>
      <textarea
        readOnly
        value={code}
        rows={5}
        onFocus={(e) => e.currentTarget.select()}
        className="mt-3 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-700"
      />
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(code).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            });
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-medium text-white hover:bg-blue-700"
        >
          {copied ? <Check className="h-4 w-4" strokeWidth={2} /> : <Copy className="h-4 w-4" strokeWidth={2} />}
          {copied ? t("copied") : t("copy")}
        </button>
        <a href={src} target="_blank" rel="noopener" className="font-medium text-blue-600 hover:underline">
          {t("preview")}
        </a>
      </div>
    </details>
  );
}
