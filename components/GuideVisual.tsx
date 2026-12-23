import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import LoopVideo from "@/components/LoopVideo";
import GuideCopyCard from "@/components/GuideCopyCard";
import type { GuideLocale } from "@/lib/content/guides";
import { SHEETS } from "@/lib/content/guideVisuals";
import type { GuideVisual as Visual, KineScreen, PatientScreen } from "@/lib/content/guideVisuals";

// Images d'un guide (données : lib/content/guideVisuals.ts). Les écrans kiné
// ont deux captures : ordinateur, et téléphone (l'écran d'ordinateur y serait
// illisible). Chaque écran ouvre le même écran dans la démo.

const HEIGHT: Record<KineScreen, number> = { accueil: 579, fiche: 770, editeur: 806, patients: 953 };
const DEMO: Record<KineScreen, string> = { accueil: "/demo/kine", fiche: "/demo/kine?ecran=fiche", editeur: "/demo/kine?ecran=editeur", patients: "/demo/kine?ecran=patients" };
const PATIENT_DEMO: Record<PatientScreen, string> = { seance: "/demo/patient?ecran=seance", douleur: "/demo/patient?ecran=seance", progres: "/demo/patient?ecran=progres", compte: "/demo/patient?ecran=compte" };

function Phone({ file, alt, className = "" }: { file: string; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- capture statique déjà compressée
    <img src={`/guide-visuels/${file}.webp`} alt={alt} width={600} height={1200} loading="lazy" className={`h-auto w-full rounded-[1.4rem] border-4 border-slate-900 bg-white shadow-lg ${className}`} />
  );
}

async function KineShot({ screen, alt, locale }: { screen: KineScreen; alt: string; locale: GuideLocale }) {
  const t = await getTranslations("home.guides");
  return (
    <Link href={DEMO[screen]} prefetch={false} className="group block">
      {/* eslint-disable-next-line @next/next/no-img-element -- capture statique déjà compressée */}
      <img src={`/guide-visuels/kine-${screen}-${locale}.webp`} alt={alt} width={1400} height={HEIGHT[screen]} loading="lazy" className="h-auto w-full rounded-2xl border border-slate-200 bg-white shadow-lg max-sm:hidden" />
      <Phone file={`m-${screen}-${locale}`} alt={alt} className="mx-auto max-w-[15rem] sm:hidden" />
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:underline max-sm:flex max-sm:justify-center">
        {t("openScreen")}
        <ArrowRight className="h-4 w-4" strokeWidth={2} />
      </span>
    </Link>
  );
}

export default async function GuideVisual({ visual: v, locale, className = "" }: { visual: Visual; locale: GuideLocale; className?: string }) {
  const caption = "text-sm leading-snug text-slate-500";

  if (v.kind === "copy") return <div className={className}><GuideCopyCard title={v.title[locale]} lines={v.lines[locale]} /></div>;

  if (v.kind === "app")
    return (
      <figure className={className}>
        <figcaption className={`mb-3 ${caption}`}>{v.caption[locale]}</figcaption>
        <KineShot screen={v.screen} alt={v.caption[locale]} locale={locale} />
      </figure>
    );

  if (v.kind === "phones")
    return (
      <div className={`mx-auto grid ${v.screens.length > 1 ? "max-w-md grid-cols-2 gap-4 sm:gap-8" : "max-w-[15rem]"} ${className}`}>
        {v.screens.map((s) => (
          <figure key={s.screen}>
            <Link href={PATIENT_DEMO[s.screen]} prefetch={false} className="block">
              <Phone file={`patient-${s.screen}-${locale}`} alt={s.caption[locale]} />
            </Link>
            <figcaption className={`mt-3 text-center ${caption}`}>{s.caption[locale]}</figcaption>
          </figure>
        ))}
      </div>
    );

  if (v.kind === "steps")
    return (
      <ol className={`space-y-12 ${className}`}>
        {v.steps.map((s, i) => (
          <li key={s.title.fr} className={s.patient ? "sm:grid sm:grid-cols-[1fr_15rem] sm:items-center sm:gap-8" : ""}>
            <div>
              <h3 className="text-lg font-semibold leading-snug text-slate-900">{i + 1}. {s.title[locale]}</h3>
              <p className="mt-1.5 text-[1.0625rem] leading-relaxed text-slate-700">{s.text[locale]}</p>
            </div>
            <div className="mt-5">
              {s.kine && <KineShot screen={s.kine} alt={s.title[locale]} locale={locale} />}
              {s.patient && (
                <Link href={PATIENT_DEMO[s.patient]} prefetch={false} className="mx-auto block max-w-[15rem]">
                  <Phone file={`patient-${s.patient}-${locale}`} alt={s.title[locale]} />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    );

  if (v.kind === "clips")
    return (
      <figure className={className}>
        {/* Même hauteur pour toutes : la largeur suit le format de chaque vidéo. */}
        <div className="flex gap-3">
          {v.clips.map((c) => (
            <div key={c.file} className="relative overflow-hidden rounded-2xl bg-slate-200" style={{ flex: `${c.tall ? 0.5625 : 1.7778} 1 0%`, aspectRatio: c.tall ? "9 / 16" : "16 / 9" }}>
              <LoopVideo src={`/videos-demo/${c.file}.mp4`} poster={`/videos-demo/${c.file}.jpg`} label={c.label[locale]} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-3 text-sm font-medium leading-snug text-slate-800">
          {v.clips.map((c) => (
            <p key={c.file} style={{ flex: `${c.tall ? 0.5625 : 1.7778} 1 0%` }}>{c.label[locale]}</p>
          ))}
        </div>
        <figcaption className={`mt-1.5 ${caption}`}>{v.caption[locale]}</figcaption>
      </figure>
    );

  if (v.kind === "bars") {
    const max = Math.max(...v.bars.map((b) => b.value));
    return (
      <figure className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
        <p className="font-semibold text-slate-900">{v.title[locale]}</p>
        <dl className="mt-4 space-y-2.5">
          {v.bars.map((b) => (
            <div key={b.label.fr} className="grid grid-cols-[9.5rem_1fr] items-center gap-3 max-sm:grid-cols-1 max-sm:gap-1">
              <dt className={`text-sm leading-tight ${b.ours ? "font-semibold text-slate-900" : "text-slate-600"}`}>{b.label[locale]}</dt>
              <dd className="flex items-center gap-2.5">
                {/* La barre la plus longue laisse la place au chiffre à sa droite ; sur téléphone, le nom passe au-dessus. */}
                <span aria-hidden className={`h-5 min-w-[3px] rounded-r ${b.ours ? "bg-blue-600" : "bg-slate-300"}`} style={{ width: `calc((100% - 4.5rem) * ${b.value / max})` }} />
                <span className={`whitespace-nowrap text-sm font-semibold tabular-nums ${b.ours ? "text-blue-700" : "text-slate-800"}`}>{b.display[locale]}</span>
              </dd>
            </div>
          ))}
        </dl>
        <figcaption className={`mt-4 ${caption}`}>{v.note[locale]}</figcaption>
      </figure>
    );
  }

  const t = await getTranslations("home.guides");
  const sheet = v.sheet ?? "vierge";
  const { wide, edit, letter } = SHEETS[sheet];
  const file = `/telechargements/${SHEETS[sheet][locale]}`;
  const usLetter = letter && locale === "en";
  return (
    <figure className={`flex items-center gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm max-sm:flex-col max-sm:items-start ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- capture statique déjà compressée */}
      <img src={`/guide-visuels/fiche-${sheet}-${locale}.webp`} alt={v.title[locale]} width={wide ? 1269 : 900} height={wide ? 897 : 1271} loading="lazy" className={`h-auto shrink-0 rounded-lg border border-slate-200 max-sm:mx-auto ${wide ? "w-64 max-sm:w-full" : "w-48 max-sm:w-56"}`} />
      <figcaption>
        <p className="font-display text-lg font-semibold leading-snug text-slate-900">{v.title[locale]}</p>
        <p className="mt-1.5 leading-relaxed text-slate-600">{v.text[locale]}</p>
        <a href={`${file}.pdf`} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
          <Download className="h-4 w-4" strokeWidth={2} />
          {t("downloadPdf")}
        </a>
        {(edit || usLetter) && (
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {edit && <a href={`${file}.${edit}`} download className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800">{t(edit === "docx" ? "downloadWord" : "downloadExcel")}</a>}
            {usLetter && <a href={`${file}-us-letter.pdf`} target="_blank" rel="noopener" className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800">{t("downloadLetter")}</a>}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
