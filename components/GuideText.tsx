import Link from "next/link";
import type { Locale } from "@/i18n/locales";
import { localizedHref } from "@/lib/i18n/localizedPaths";

// Texte avec liens « [texte](/adresse) » et tableau comparatif : guides et pages par pays.

/**
 * Liens dans le texte d'un guide : « [texte](/adresse) » dans lib/content/guides.ts
 * devient un vrai lien. Les liens internes entre guides aident Google à trouver
 * les pages et à comprendre de quoi elles parlent (texte du lien = sujet visé).
 */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (!m) return part;
        return (
          <Link key={i} href={localizedHref(m[2], locale)} className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700">
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

/** Tableau comparatif d'un guide ; sur téléphone, le critère passe au-dessus des deux colonnes. */
export function CompareTable({ table, locale }: { table: { columns: string[]; rows: string[][] }; locale: Locale }) {
  // Deux colonnes seulement : la réponse prend toute la largeur du téléphone.
  const wide = table.columns.length === 2 ? "max-sm:col-span-2" : "";
  // Trois colonnes de valeurs courtes (des prix) : côte à côte sur le téléphone aussi.
  const grid =
    table.columns.length === 4 && table.rows.every((r) => r.slice(1).every((c) => c.length <= 14)) ? "max-sm:grid-cols-3" : "max-sm:grid-cols-2";
  // Notre colonne se repère d'un coup d'œil (sur téléphone, les valeurs s'empilent : pas de fond).
  const ours = table.columns.findIndex((c, i) => i > 0 && c.startsWith("EasyPhysio"));
  const tint = (i: number) => (i === ours ? "sm:bg-brand-soft sm:px-3 max-sm:text-brand-dark" : "");
  return (
    <table className="mt-7 w-full tabular-nums border-collapse text-left text-[0.95rem] leading-snug text-slate-700 max-sm:block">
      <thead className="max-sm:block">
        <tr className={`border-b-2 border-ink align-bottom text-ink max-sm:grid max-sm:gap-x-4 ${grid}`}>
          {table.columns.map((c, i) => (
            <th key={c} scope="col" className={`py-2.5 pr-4 font-semibold max-sm:pr-0 ${i === 0 ? "w-[28%] max-sm:sr-only" : wide} ${tint(i)} ${i === ours ? "sm:rounded-t-lg" : ""}`}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody className="max-sm:block">
        {table.rows.map((r) => (
          <tr key={r.join()} className={`border-b border-line align-top max-sm:grid max-sm:gap-x-4 max-sm:py-3 ${grid}`}>
            {r.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="py-3 pr-4 font-medium text-slate-900 max-sm:col-span-full max-sm:pb-1.5 max-sm:pr-0 max-sm:pt-0 max-sm:text-sm max-sm:text-slate-500">{cell}</th>
              ) : (
                <td key={i} className={`py-3 pr-4 max-sm:p-0 ${wide} ${tint(i)}`}><RichText text={cell} locale={locale} /></td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
