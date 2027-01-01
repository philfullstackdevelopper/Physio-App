import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { accountRel } from "@/lib/seo/links";
import { faqLd, graph, organizationLd, webPageLd, websiteLd } from "@/lib/seo/structuredData";
import { buildFaq } from "@/lib/seo/faq";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import FaqSection from "@/components/FaqSection";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PhoneMockup from "@/components/PhoneMockup";
import FitToBox from "@/components/FitToBox";
import FitToViewport from "@/components/FitToViewport";
import KineJourneyDemo from "@/components/KineJourneyDemo";
import KinePhonePreview from "@/components/KinePhonePreview";
import ComparisonTable from "@/components/ComparisonTable";
import KinePlans from "@/components/KinePlans";
import { FILMED_EXERCISE_NAMES } from "@/lib/exercise/filmedExercises";
import ExerciseShowcase from "@/components/ExerciseShowcase";
import Testimonials from "@/components/Testimonials";
import { HandNote, Underlined } from "@/components/HandDrawn";
import Reveal from "@/components/Reveal";
import ClientMessages from "@/components/ClientMessages";
import { HOME_MESSAGES } from "@/lib/i18n/clientMessages";
import SkipOnPhone from "@/components/SkipOnPhone";
import HashAnchor from "@/components/HashAnchor";
import PhoneHomePages from "@/components/PhoneHomePages";
import WaitlistForm from "@/components/WaitlistForm";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { firstMonthFreeLabel, firstMonthFreeActive } from "@/lib/billing/patientPlans";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";

// Textes de la landing réécrits le 2026-10-10 (Philippe : le site faisait
// trop « IA ») : des phrases qu'un kiné dirait, des faits vérifiables, plus de
// formules lisses. « Gratuit pour les patients » a été retiré : le patient
// paie son kiné quand celui-ci fixe un tarif (voir #tarifs). La liste de 3 puces sous les boutons du haut a été
// retirée le 2026-10-31 (Philippe : « serves no use »).

function PrimaryCta({
  href = "/signup/kine",
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      rel={accountRel(href)}
      prefetch={!href.startsWith("#")}
      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
    >
      {children}
      <ArrowRight className="h-4 w-4" strokeWidth={2} />
    </Link>
  );
}

// Adresse française « / », anglaise « /en » (lib/i18n/localizedPaths.ts) : sans
// ces balises, Google ne voyait que la version française de l'accueil.
export async function generateMetadata() {
  return { alternates: bilingualAlternates("/", await getLocale()) };
}

export default async function Home() {
  // Textes : messages/<langue>/home.json (home.landing).
  const t = await getTranslations("home.landing");
  // Données lues par Google et les assistants IA (lib/seo/structuredData.ts).
  const locale = (await getLocale()) as Locale;
  // L'offre, à côté des boutons (2026-12-28) : même phrase que dans la démo.
  const tOffer = await getTranslations("demo.invite");
  const offer = firstMonthFreeActive() ? tOffer("offerPilot", { date: firstMonthFreeLabel(locale) }) : tOffer("offer");
  const tFaq = await getTranslations("home.faq");
  const tSite = await getTranslations("common.site");
  const seo = graph(
    organizationLd(),
    websiteLd(locale),
    webPageLd({ url: bilingualAlternates("/", locale).canonical, name: tSite("homeTitle"), description: tSite("description"), locale }),
    faqLd(buildFaq(tFaq as unknown as Parameters<typeof buildFaq>[0], intlTag(locale))),
  );
  return (
    <ClientMessages only={HOME_MESSAGES}>
    <div className="relative min-h-screen bg-[#f6f8fd] text-slate-800">
      <JsonLd data={seo} />
      <HashAnchor />
      <div className="relative z-10">
      <SiteHeader />

      {/* Téléphone (Philippe, 2026-12-30 : « on ne devrait pas pouvoir défiler »)
          : l'accueil tient sur un écran (accroche, boutons, vidéos). Les autres
          parties s'ouvrent une par une depuis le menu (PhoneHomePages,
          .phone-home dans globals.css). Ordinateur et tablette : inchangés. */}
      <main className="phone-home mx-auto max-w-6xl px-6">
        <PhoneHomePages />
        {/* ── Hero ─────────────────────────────────────────────── */}
        {/* Tout le hero — texte, boutons ET le téléphone en entier — doit
            être visible dès l'arrivée, sans défiler, sur tout écran
            (Philippe, 2026-09-29) : la section fait la hauteur de l'écran
            (min-h-dvh, pt = place du header fixe), le texte se resserre sur
            les écrans peu hauts (variante `short`, app/globals.css) et le
            téléphone se réduit tout seul dans la place restante (FitToBox).
            Exception sur téléphone (< 640 px) : le texte prend déjà presque
            tout l'écran, le téléphone y tombait au tiers de sa taille,
            illisible (Philippe, 2026-10-02) — il passe donc juste en dessous,
            à la hauteur d'un écran.
            Téléphone, 2026-10-26 (Philippe) : plus de faux téléphone ici —
            accroche, phrase courte et boutons, puis directement les
            illustrations d'exercices, « Lundi matin » et « Utilisé au
            cabinet » (ordre changé par max-sm:order-* sur <main>). */}
        {/* phone-land: téléphone à l'horizontale (globals.css) — texte à gauche,
            téléphone à droite comme sur PC, le tout dans la hauteur de l'écran
            (Philippe, 2026-10-04 : « quand on tourne le téléphone, tout bugge »). */}
        <section className="phone-home-first flex flex-col gap-4 pb-4 pt-20 max-sm:shrink-0 max-sm:pb-0 sm:min-h-dvh lg:grid lg:grid-cols-[minmax(0,41rem)_18rem] lg:items-center lg:justify-center lg:gap-16 lg:pb-6 lg:pt-24 lg:short:pt-20 phone-land:grid phone-land:h-dvh phone-land:min-h-0 phone-land:grid-cols-[minmax(0,1fr)_10rem] phone-land:items-center phone-land:gap-6 phone-land:pb-2 phone-land:pt-16">
          <div className="relative">
            {/* Ce qu'est EasyPhysio, en une ligne, avant l'accroche : c'est la
                première phrase que lisent Google et les assistants IA (pack SEO
                d'Esteban, 2026-12-06 : les IA reprennent la première phrase
                visible). Petite ligne, pour ne pas changer la mise en page. */}
            {/* Affichée SOUS le titre (flex-col-reverse), première dans le code
                (2026-12-28) : le petit libellé bleu au-dessus d'un titre fait
                « page générée ». */}
            <div className="flex flex-col-reverse">
            <p className="mt-3 text-base font-medium text-slate-900 animate-[fadeInUp_0.6s_ease-out_both] max-sm:mt-2 max-sm:text-[15px] sm:mt-4 lg:short:mt-3 phone-land:mt-1.5 phone-land:text-xs">
              {/* Lien vers la page du logiciel (playbook, 2027-01-01) : l'accueil n'y
                  menait que par le menu et le pied de page. Même apparence. */}
              {locale === "fr" || locale === "en" ? (
                <Link href={localizedHref("/logiciel-exercices-kine", locale)} className="underline-offset-4 hover:underline">{t("heroEyebrow")}</Link>
              ) : t("heroEyebrow")}
            </p>
            <h1 className="font-display animate-[fadeInUp_0.6s_ease-out_both] text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.6rem] lg:text-[2.75rem] lg:short:text-[2.3rem] phone-land:text-[1.6rem]">
              {/* La réponse que tout kiné a entendue, puis ce que l'appli change. */}
              {t("heroTitle")}
              <br className="hidden sm:block" />{" "}{t("heroTitleNow")}{" "}<Underlined>{t("heroTitleSee")}</Underlined>
            </h1>
            </div>
            {/* Téléphone (2026-10-26) : une phrase courte, la version longue
                plus bas est masquée sur petit écran. */}
            <p className="mt-2 text-[15px] leading-snug text-slate-600 sm:hidden phone-land:hidden">
              {t("heroShort")}
            </p>
            {/* Téléphone : la démo d'abord, en grand ; le compte juste dessous
                (Philippe, 2026-12-29 : la démo doit donner envie dès l'arrivée). */}
            <div className="mt-4 flex flex-col gap-3.5 sm:hidden">
              <Link
                href={localizedHref("/demo", locale)}
                prefetch
                className="demo-cta flex h-16 items-center gap-3 rounded-full bg-amber-400 pl-2.5 pr-5 text-slate-950 transition active:scale-[0.97]"
              >
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-amber-400">
                  <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={0} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-lg font-semibold">{t("tryDemo")}</span>
                  <span className="text-[13px] text-slate-950/75">{t("tryDemoHint")}</span>
                </span>
                <ArrowRight aria-hidden className="ml-auto h-5 w-5" strokeWidth={2} />
              </Link>
              <Link
                href={SIGNUPS_OPEN ? "/signup/kine" : "#liste-attente"}
                rel={SIGNUPS_OPEN ? "nofollow" : undefined}
                prefetch={SIGNUPS_OPEN}
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-3 text-[15px] font-medium text-slate-900 transition active:scale-[0.97]"
              >
                {SIGNUPS_OPEN ? t("createAccount") : t("notifyMe")}
              </Link>
            </div>
            {SIGNUPS_OPEN && <p className="mt-2 text-xs leading-snug text-slate-600 sm:hidden">{offer}</p>}
            <p className="animate-[fadeInUp_0.6s_ease-out_both] [animation-delay:160ms] mt-2 max-w-lg text-base leading-relaxed text-slate-600 max-sm:hidden sm:mt-2 sm:text-lg lg:short:mt-1.5 lg:short:text-base phone-land:mt-2 phone-land:text-sm">
              {t("heroLong")}
            </p>

            <div className="animate-[fadeInUp_0.6s_ease-out_both] [animation-delay:220ms] mt-5 flex flex-col gap-3 max-sm:hidden sm:mt-8 sm:flex-row sm:items-center lg:short:mt-5 phone-land:mt-3">
              {/* Démo dans le navigateur, sans compte. Bouton principal de l'accueil :
                  jaune, la seule couleur chaude de la page, reprise sur le téléphone au
                  survol et par le guide de la démo (Philippe, 2026-12-29). */}
              <Link
                href={localizedHref("/demo", locale)}
                prefetch
                className="demo-cta group/demo inline-flex items-center gap-3.5 whitespace-nowrap rounded-full bg-amber-400 py-2.5 pl-2.5 pr-8 text-slate-950 transition hover:bg-amber-300 active:scale-[0.97] phone-land:gap-2 phone-land:py-1.5 phone-land:pl-1.5 phone-land:pr-4"
              >
                <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-950 text-amber-400 transition-transform duration-200 ease-out group-hover/demo:scale-105 phone-land:h-8 phone-land:w-8">
                  <Play className="ml-0.5 h-5 w-5 fill-current phone-land:h-3.5 phone-land:w-3.5" strokeWidth={0} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-xl font-semibold phone-land:text-base">{t("tryDemo")}</span>
                  <span className="text-sm text-slate-950/75 phone-land:hidden">{t("tryDemoHint")}</span>
                </span>
              </Link>
              <Link
                href={SIGNUPS_OPEN ? "/signup/kine" : "#liste-attente"}
                rel={SIGNUPS_OPEN ? "nofollow" : undefined}
                prefetch={SIGNUPS_OPEN}
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-6 font-medium text-slate-900 transition hover:border-slate-400 active:scale-[0.97] phone-land:h-11 phone-land:px-4 phone-land:text-sm"
              >
                {SIGNUPS_OPEN ? t("createKineAccount") : t("joinWaitlist")}
              </Link>
            </div>
            {SIGNUPS_OPEN && <p className="mt-3 text-pretty text-sm text-slate-600 max-sm:hidden phone-land:hidden">{offer}</p>}
            {/* Patients déjà suivis : à part des deux boutons, qui s'adressent aux kinés. */}
            <Link
              href="/login"
              rel="nofollow"
              prefetch
              className="group/login mt-3 inline-flex items-center gap-1.5 rounded-full text-[15px] font-medium text-slate-900 transition-colors hover:text-blue-700 max-sm:hidden"
            >
              {t("haveProgramme")}
              <ArrowRight aria-hidden className="h-4 w-4 text-blue-600 transition-transform duration-200 ease-out group-hover/login:translate-x-0.5" strokeWidth={2} />
            </Link>

            {/* Note manuscrite vers le téléphone de démo — grand écran seulement.
                Dans le flux, sous les boutons (2026-11-01) : placée en absolu,
                elle chevauchait « J'ai déjà un programme » selon la taille
                de la fenêtre. */}
            <div className="mt-5 flex justify-end max-lg:hidden lg:short:mt-3">
              <HandNote className="-mr-6 -rotate-3 animate-[fadeInUp_0.6s_ease-out_both] [animation-delay:900ms]">
                {t("handNote")}
              </HandNote>
            </div>

          </div>

          {/* 280 × 620 : taille naturelle du PhoneMockup (cadre 260 px + écran
              540 px + bordures) + marge pour le flottement et l'inclinaison 3D. */}
          <FitToBox
            width={280}
            height={620}
            className="min-h-0 flex-1 max-sm:hidden phone-land:block phone-land:h-full phone-land:self-stretch animate-[fadeInUp_0.7s_ease-out_both] [animation-delay:250ms] lg:h-full lg:self-stretch"
          >
            <SkipOnPhone>
              <PhoneMockup href="/demo/patient" cta={t("tryDemo")} />
            </SkipOnPhone>
          </FitToBox>

        </section>

        {/* ── Exercices en vidéo ───────────────────────────────── */}
        {/* Juste après l'ouverture, avant « Lundi matin » (Philippe, 2026-12-23) ;
            c'était déjà l'ordre sur téléphone. */}
        <Reveal className="phone-home-first phone-home-videos">
        {/* Téléphone (Philippe, 2026-12-22) : pas de titre ni de phrase, les
            vidéos se voient dès l'arrivée, juste sous les boutons. Le titre
            reste lu par les lecteurs d'écran et les moteurs de recherche. */}
        <section className="mt-16 max-sm:mt-0 max-sm:h-full sm:mt-24 phone-land:mt-12 phone-land:grid phone-land:grid-cols-[1fr_3fr] phone-land:items-center phone-land:gap-5">
          <div className="max-sm:sr-only">
            <h2 className="font-display max-w-2xl text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">
              {t("showcaseTitle")}
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-600 sm:short:mt-1 phone-land:hidden">
              {t("showcaseBody", { count: FILMED_EXERCISE_NAMES.size })}
            </p>
          </div>
          {/* Pas de FitToViewport : le bandeau a déjà une hauteur qui tient
              sur un écran, et la réduction le rendait plus étroit que la page. */}
          <div className="mt-8 max-sm:mt-0 max-sm:h-full sm:short:mt-4 phone-land:mt-0">
            <ExerciseShowcase />
          </div>
        </section>
        </Reveal>

        {/* ── Côté kiné : tableau de bord → patient → action ─────── */}
        <Reveal>
        <section id="cote-kine" className="mt-24 max-sm:mt-20 scroll-mt-24 sm:mt-32">
          <div className="mx-auto max-w-2xl text-center sm:short:max-w-5xl">
            <h2 className="font-display text-xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">
              {t("kineTitle")}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:mt-4 sm:text-lg sm:short:mt-1 sm:short:text-sm">
              {t("kineBody")}
            </p>
          </div>

          {/* La démo déborde de la colonne de texte : pleine largeur jusqu'à 1 200 px.
              Entre 1024 et 1240 px (iPad paysage) elle ne sort que de la marge
              de la page, sinon elle dépassait de l'écran (audit 2026-10-10). */}
          <FitToViewport stable className="mx-auto mt-4 max-w-7xl max-sm:hidden sm:mt-12 sm:short:mt-4 lg:-mx-6 min-[1240px]:-mx-16 phone-land:mt-2 phone-land:block phone-land:max-w-[calc((100dvh-10.5rem)*1.65)]">
            <SkipOnPhone>
              <KineJourneyDemo />
            </SkipOnPhone>
          </FitToViewport>
          {/* Téléphone : le vrai accueil kiné version téléphone, dans un
              téléphone (2026-10-26). PC et tablette : la démo ci-dessus. */}
          <div className="mt-5 sm:hidden phone-land:hidden">
            <KinePhonePreview />
          </div>

          {/* Lien « Essayer l'appli dans votre navigateur » retiré : la démo
              est déjà proposée dans le hero (Philippe, 2026-11-06 : audit, on
              allège — un seul bouton par section). */}

          {/* Masqué sur téléphone et écran peu haut : le header garde son bouton « Créer un compte ». */}
          <div className="mt-10 hidden text-center sm:block sm:short:hidden">
            {SIGNUPS_OPEN ? (
              <PrimaryCta>{t("createKineAccount")}</PrimaryCta>
            ) : (
              <PrimaryCta href="#liste-attente">{t("joinWaitlist")}</PrimaryCta>
            )}
          </div>
        </section>
        </Reveal>

        {/* ── Comparaison ──────────────────────────────────────── */}
        <Reveal>
        {/* Dès lg : titre à gauche, tableau à droite — le titre ne prend plus
            de hauteur au-dessus du tableau (tenir sur un écran, Philippe
            2026-09-29). */}
        <section id="comparaison" className="mt-24 scroll-mt-24 sm:mt-32 lg:grid lg:grid-cols-[1fr_3fr] lg:items-center lg:gap-10 phone-land:mt-12">
          {/* Téléphone : le titre sans le paragraphe (2026-10-26 : sans
              titre, on ne savait pas à quoi servait le tableau). Dès sm :
              inchangé. */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 className="font-display max-w-xl text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">
                {t("comparisonTitle")}
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-slate-600 sm:short:mt-1 max-sm:hidden phone-land:hidden">
                {t("comparisonBody1")}{" "}
                <br className="hidden sm:block lg:hidden" />
                {t("comparisonBody2")}
              </p>
            </div>
          </div>
          <FitToViewport className="max-sm:mt-5 sm:mt-8 sm:short:mt-4 lg:mt-0 phone-land:mt-2">
            <ComparisonTable />
          </FitToViewport>
        </section>
        </Reveal>

        {/* ── Témoignages ──────────────────────────────────────── */}
        {/* Ces témoignages sont des exemples (portraits générés, cabinets
            français) : pas montrés aux lecteurs japonais. */}
        {locale !== "ja" && (
          <Reveal>
          <section className="mt-24 sm:mt-32 phone-land:mt-12 phone-land:grid phone-land:grid-cols-[1fr_3fr] phone-land:items-center phone-land:gap-5">
            <h2 className="font-display max-w-xl text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">
              {t("testimonialsTitle1")}
              <br className="sm:hidden" />{" "}
              {t("testimonialsTitle2")}
            </h2>
            <FitToViewport>
              <Testimonials />
            </FitToViewport>
          </section>
          </Reveal>
        )}

        {/* ── Tarifs ───────────────────────────────────────────── */}
        {/* Offre de lancement (2026-12-07) : accès gratuit pour les patients jusqu'au
            31 mars 2027 (KinePlans l'annonce, puis le modèle ci-dessous).
            Modèle définitif (Philippe, 2026-11-04) : l'appli est gratuite pour
            le kiné ; chaque patient paie 9,99 € par mois = 3,99 € d'accès à
            EasyPhysio + 6,00 € de programme versés au kiné. Un seul simulateur
            (KinePlans) sous la question d'accroche ; l'ancre #formules est
            gardée ici pour le lien « Tarifs ». Montants : lib/billing/patientPlans.ts. */}
        <Reveal>
        <section id="tarifs" className="mt-24 scroll-mt-24 text-center sm:mt-32">
          <span id="formules" className="block scroll-mt-24" aria-hidden="true" />
          {/* Titre repris de l'ancienne section « Rémunération », supprimée le
              2026-10-28 (Philippe) : les tarifs juste en dessous donnaient déjà
              toutes ses informations ; seule sa question d'accroche est gardée. */}
          <h2 className="font-display mx-auto max-w-xl text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">
            {t("pricingTitle")}
          </h2>

          {/* Paragraphe d'intro retiré : KinePlans dit déjà la même chose
              (Philippe, 2026-11-06 : audit, on allège). */}
          <FitToViewport className="mt-10 sm:short:mt-5 phone-land:mt-2">
            <KinePlans />
          </FitToViewport>
        </section>
        </Reveal>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <Reveal>
        <section id="faq" className="mx-auto mt-24 max-w-2xl scroll-mt-28 sm:mt-32 phone-land:mt-12 phone-land:grid phone-land:max-w-none phone-land:grid-cols-[1fr_2fr] phone-land:items-center phone-land:gap-5">
          <div>
            <h2 className="font-display text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">
              {t("faqTitle")}
            </h2>
          </div>
          <div className="mt-8 sm:short:mt-4 phone-land:mt-0">
            <FaqSection />
          </div>
        </section>
        </Reveal>

        {/* ── Final CTA ────────────────────────────────────────── */}
        <Reveal>
        <section id="liste-attente" className="my-24 scroll-mt-24 sm:my-32 phone-land:my-12">
          <div className="rounded-2xl bg-slate-900 px-8 py-14 text-center max-sm:px-5 max-sm:py-10 sm:px-14 sm:short:py-6 phone-land:py-6">
            {/* Avant le lancement (lib/launchFlags.ts) : ce bloc ne propose que la
                liste d'attente. Après : le texte et les boutons d'inscription. */}
            <h2 className="font-display mx-auto max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl phone-land:text-2xl">
              {SIGNUPS_OPEN ? t("finalTitleOpen") : t("finalTitleWaitlist")}
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-300 sm:short:mt-2 sm:short:text-sm">
              {SIGNUPS_OPEN ? t("finalBodyOpen") : t("finalBodyWaitlist")}
            </p>
            <p className="mt-6 text-sm text-slate-300 sm:short:hidden phone-land:mt-3">
              {t("finalNote")}
            </p>
            {SIGNUPS_OPEN && (
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:short:mt-5 phone-land:mt-4">
              <Link
                href="/signup/kine"
                rel="nofollow"
                prefetch
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-6 py-3 font-medium text-slate-900 shadow-sm transition hover:bg-slate-100 active:scale-95"
              >
                {t("createKineAccount")}
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                href="/login"
                rel="nofollow"
                prefetch
                className="inline-flex items-center justify-center font-medium text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
              >
                {t("signIn")}
              </Link>
            </div>
            )}

            {/* Liste d'attente (Philippe, 2026-10-12) : seulement tant que les
                inscriptions sont fermées. Inscriptions ouvertes, l'inscription est
                gratuite, le formulaire faisait doublon (Philippe, 2026-11-06 :
                audit, on allège). La liste déjà collectée reste dans /admin. */}
            {!SIGNUPS_OPEN && (
              <div className="mx-auto mt-8 max-w-md sm:short:mt-5 phone-land:mt-4">
                <WaitlistForm />
                <p className="mt-5 text-sm text-slate-400">
                  {t("haveAccount")}{" "}
                  <Link href="/login" rel="nofollow" className="font-medium text-white underline-offset-4 hover:underline">
                    {t("signIn")}
                  </Link>
                </p>
              </div>
            )}
          </div>
        </section>
        </Reveal>
      </main>

      <div className="phone-home-footer"><SiteFooter /></div>
      </div>
    </div>
    </ClientMessages>
  );
}
