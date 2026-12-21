import {
  HIGHEST_PLATFORM_CENTS,
  KINE_FOLLOW_UP_CENTS,
  LOWEST_PLATFORM_CENTS,
  TRIAL_DAYS,
  pilotEndLabel,
  pilotFreeAccessActive,
} from "@/lib/billing/patientPlans";
import { intlTag } from "@/lib/i18n/translator";
import type { Guide, GuideLocale, GuideText } from "@/lib/content/guides";

/** Texte d'un guide dans la langue voulue, montants remplis depuis patientPlans. */
export function guideText(guide: Guide, locale: string): GuideText {
  const lang: GuideLocale = locale === "en" ? "en" : "fr";
  const tag = intlTag(lang);
  const euros = (c: number) => (c / 100).toLocaleString(tag, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const values: Record<string, string> = {
    kine: euros(KINE_FOLLOW_UP_CENTS),
    low: euros(LOWEST_PLATFORM_CENTS),
    high: euros(HIGHEST_PLATFORM_CENTS),
    trial: String(TRIAL_DAYS),
  };
  // Français : espace insécable devant € % : ; ! ? » et après «, pour qu'un prix
  // ne soit jamais coupé en fin de ligne (« 199 / € par an », 2026-12-21).
  const nbsp = (s: string) => (lang === "fr" ? s.replace(/ (?=[€%:;!?»])/g, "\u00a0").replace(/« /g, "«\u00a0") : s);
  const fill = (s: string) => nbsp(s.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m));
  const src = guide.text[lang];
  // Phase pilote (Philippe, 2026-12-07) : toute section qui montre ce que paie
  // le patient commence par la gratuité jusqu'au 31 mars 2027. Le texte des
  // guides vit dans lib/content/guides.ts (FR + EN), comme celui-ci.
  const pilotNote = pilotFreeAccessActive()
    ? lang === "en"
      ? `Pilot phase: until ${pilotEndLabel("en")}, access is free for patients, with no bank card; the prices below apply afterwards.`
      : `Phase pilote : jusqu'au ${pilotEndLabel("fr")}, l'accès est gratuit pour les patients, sans carte bancaire ; les tarifs ci-dessous s'appliquent ensuite.`
    : null;
  const showsPatientPrice = (s: { paragraphs: string[]; bullets?: string[]; table?: { rows: string[][] } }) =>
    [...s.paragraphs, ...(s.bullets ?? []), ...(s.table?.rows.flat() ?? [])].some((x) => x.includes("{low}") || x.includes("{trial}"));
  return {
    title: fill(src.title),
    seoTitle: src.seoTitle,
    seoDescription: src.seoDescription,
    description: fill(src.description),
    sections: src.sections.map((s) => ({
      heading: fill(s.heading),
      paragraphs: [...(pilotNote && showsPatientPrice(s) ? [pilotNote] : []), ...s.paragraphs.map(fill)],
      bullets: s.bullets?.map(fill),
      table: s.table && { columns: s.table.columns.map(fill), rows: s.table.rows.map((r) => r.map(fill)) },
    })),
    sources: src.sources,
    summary: src.summary ? fill(src.summary) : undefined,
    faq: src.faq?.map((f) => ({ q: fill(f.q), a: fill(f.a) })),
  };
}
