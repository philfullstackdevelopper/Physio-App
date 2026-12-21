"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";

// Carte à copier d'un guide (questions, lignes à remplir) : le lecteur repart
// avec quelque chose d'utilisable tout de suite.
export default function GuideCopyCard({ title, lines }: { title: string; lines: string[] }) {
  const t = useTranslations("home.guides.copyCard");
  const [copied, setCopied] = useState(false);
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <figcaption className="flex items-start justify-between gap-4">
        <span className="font-semibold leading-snug text-slate-900">{title}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText([title, "", ...lines].join("\n")).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }, () => {});
          }}
          className="-m-1.5 inline-flex shrink-0 items-center gap-1.5 rounded-lg p-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
        >
          {copied ? <Check className="h-4 w-4" strokeWidth={2} /> : <Copy className="h-4 w-4" strokeWidth={2} />}
          <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
        </button>
      </figcaption>
      <ul className="mt-3 divide-y divide-slate-100 text-slate-700">
        {lines.map((l) => (
          <li key={l} className="py-2.5 leading-snug">{l}</li>
        ))}
      </ul>
    </figure>
  );
}
