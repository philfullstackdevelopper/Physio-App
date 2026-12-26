import { GUIDE_FIGURES } from "@/lib/content/guideFigures";

/** Rangée de chiffres clés sous le titre d'un guide, comme sur la page des chiffres. */
export function GuideKeyFigures({ slug, locale }: { slug: string; locale: string }) {
  const figures = GUIDE_FIGURES[slug]?.[locale === "fr" ? "fr" : "en"];
  if (!figures?.length) return null;
  const cols = figures.length === 4 ? "lg:grid-cols-4" : figures.length === 3 ? "sm:grid-cols-3" : "";
  return (
    <dl className={`mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-slate-200 py-7 ${cols}`}>
      {figures.map(([value, label], i) => (
        <div key={label} className={`flex flex-col-reverse justify-end ${figures.length === 3 && i === 2 ? "max-sm:col-span-2" : ""}`}>
          <dt className="mt-1 text-pretty text-sm leading-snug text-slate-600">{label}</dt>
          <dd className="font-display text-2xl font-semibold tabular-nums tracking-[-0.02em] text-slate-900 sm:text-3xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
