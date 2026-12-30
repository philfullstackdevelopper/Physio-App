import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import ExerciseIllustration from "@/components/ExerciseIllustration";
import { LogoLockup } from "@/components/Logo";
import JsonLd from "@/components/JsonLd";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { breadcrumbLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// Entrée de la démo publique (2026-10-16) : le visiteur choisit l'espace à
// visiter. Données fictives, rien n'est enregistré (voir components/DemoShell.tsx).
//
// Même double page que « Créer un compte » (app/signup/page.tsx) — Philippe,
// 2026-10-17 : « mets la double page que j'avais déjà avec les couleurs » :
// bleu côté kiné, vert côté patient, chaque moitié est un seul grand lien.
export async function generateMetadata() {
  const t = await getTranslations("demo.meta");
  // La démo s'essaie sans compte : c'est l'offre que les moteurs et les
  // assistants IA doivent lire en premier (pack de recherche SEO, 2026-11-25).
  // Seule cette page d'entrée est indexée (« essayer gratuitement, sans
  // inscription ») ; les écrans /demo/kine et /demo/patient, avec leurs
  // patients fictifs, restent hors index (app/demo/layout.tsx).
  return {
    title: t("entry"),
    description: t("entryDescription"),
    robots: { index: true, follow: true },
    // « /demo » en français, « /en/demo » en anglais (audit du 2026-12-30).
    alternates: bilingualAlternates("/demo", await getLocale()),
  };
}

const SIDE =
  "demo-side group relative flex min-h-0 flex-1 basis-0 flex-col items-center justify-center gap-4 overflow-hidden px-6 text-center transition-colors duration-200 focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-8 focus-visible:outline-white sm:gap-6 lg:gap-7 short:lg:gap-5 phone-land:gap-2";

// Trois semaines d'un programme de genou, du plus doux au plus dur.
const WEEKS = ["Straight Leg Raise", "Glute Bridge", "Bodyweight Squat"];

function SideTitle({ title, text, tone, arrow }: { title: string; text: string; tone: string; arrow: string }) {
  return (
    <div className="flex flex-col items-center">
      <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl phone-land:text-2xl">{title}</h2>
      <p className={`mt-2 max-w-[19rem] text-[15px] lg:max-w-[27rem] leading-snug lg:mt-3 lg:text-base phone-land:text-sm ${tone}`}>{text}</p>
      <span
        aria-hidden
        className={`mt-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white text-white transition-colors duration-200 group-hover:bg-white group-focus-visible:bg-white lg:mt-5 short:lg:mt-4 lg:h-12 lg:w-12 phone-land:hidden ${arrow}`}
      >
        <ArrowRight className="demo-side-arrow h-5 w-5" strokeWidth={2.25} />
      </span>
    </div>
  );
}

export default async function DemoPage() {
  const t = await getTranslations("demo.entry");
  const tMeta = await getTranslations("demo.meta");
  const tShell = await getTranslations("demo.shell");
  const tWeeks = await getTranslations("dashboard.weekProgramme");
  const locale = await getLocale();
  const url = bilingualAlternates("/demo", locale).canonical;
  const home = localizedHref("/", locale);
  return (
    <main className="relative min-h-dvh bg-slate-950">
      {/* Titre principal pour les moteurs et les lecteurs d'écran ; rien ne change à l'œil. */}
      <h1 className="sr-only">{tMeta("entry")}</h1>
      {/* Ce que contient la démo, en texte lisible (2026-12-21, contrôle GEO) :
          la page n'avait que 371 caractères visibles, trop peu pour qu'un
          moteur ou un assistant IA comprenne ce qu'elle propose. Même texte
          pour les lecteurs d'écran ; la mise en page ne change pas. */}
      <p className="sr-only">{t("intro")}</p>
      <JsonLd
        data={graph(
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: tMeta("entry"),
            description: t("intro"),
            isPartOf: { "@id": `${siteConfig.url}/#site` },
            about: { "@id": `${siteConfig.url}/#organisation` },
            inLanguage: locale === "fr" ? "fr-FR" : locale,
          },
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${home}` },
            { name: tMeta("entry"), url },
          ]),
        )}
      />
      <Link href={home} prefetch aria-label={t("homeAria")} className="absolute left-4 top-4 z-10 flex origin-left items-center gap-2.5 max-sm:scale-[0.8] lg:left-8 lg:top-8">
        <LogoLockup height={40} tone="light" />
      </Link>
      {/* Déjà convaincu : pas besoin de passer par la démo (2026-12-28). */}
      <Link
        href="/signup/kine"
        rel="nofollow"
        prefetch
        className="absolute right-4 top-4 z-10 flex h-10 items-center whitespace-nowrap rounded-full bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-blue-50 max-sm:px-3 max-sm:text-xs lg:right-8 lg:top-8"
      >
        {tShell("signup")}
      </Link>

      {/* Deux métiers, deux dessins (Philippe, 2026-12-29) : un seul mot par
          côté. Kiné = la frise des semaines ; patient = l'exercice en
          mouvement. Mêmes dessins que l'application. Le côté survolé
          s'élargit (.demo-side, app/globals.css). */}
      <div className="flex h-dvh min-h-[34rem] flex-col lg:min-h-[28rem] lg:flex-row phone-land:min-h-0 phone-land:flex-row">
        <Link href="/demo/kine" prefetch className={`${SIDE} bg-blue-900 pt-16 hover:bg-blue-800 focus-visible:bg-blue-800 lg:pb-20 lg:pt-20 phone-land:pt-14`}>
          <div aria-hidden className="demo-side-art flex h-28 items-center sm:h-44 lg:h-[min(15rem,34dvh)] phone-land:h-24">
            <div className="demo-weeks flex h-[88%]">
              {WEEKS.map((exercise, i) => (
                <div key={exercise} className={`demo-week flex h-full flex-col items-center justify-center gap-1 ${i === 1 ? "bg-white" : "bg-blue-200"}`}>
                  <span className="text-xs font-semibold text-blue-900 lg:text-sm phone-land:text-[11px]">{tWeeks("weekN", { n: i + 1 })}</span>
                  <ExerciseIllustration name={exercise} animate={i === 1} still="middle" className="h-[62%] w-[70%]" />
                </div>
              ))}
            </div>
          </div>
          <SideTitle title={t("kineTitle")} text={t("kineText")} tone="text-blue-100" arrow="group-hover:text-blue-900 group-focus-visible:text-blue-900" />
        </Link>

        <Link href="/demo/patient" prefetch className={`${SIDE} bg-emerald-900 pb-10 hover:bg-emerald-800 focus-visible:bg-emerald-800 lg:pb-20 lg:pt-20 phone-land:pt-14`}>
          <div aria-hidden className="demo-side-art flex h-28 items-end sm:h-44 lg:h-[min(15rem,34dvh)] phone-land:h-24">
            <ExerciseIllustration name="Bodyweight Squat" className="aspect-square h-full brightness-0 invert lg:origin-bottom lg:scale-125" />
          </div>
          <SideTitle title={t("patientTitle")} text={t("patientText")} tone="text-emerald-100" arrow="group-hover:text-emerald-900 group-focus-visible:text-emerald-900" />
        </Link>
      </div>

      {/* Bandeau du bas : ce qu'est la démo + retour. */}
      <p className="absolute bottom-4 left-1/2 z-10 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 text-center text-xs text-white/80 sm:text-sm lg:bottom-8">
        {t("footer")}{" "}
        <Link href={home} className="font-medium text-white underline underline-offset-2 hover:no-underline">
          {t("back")}
        </Link>
      </p>
    </main>
  );
}
