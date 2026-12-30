import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell from "@/components/GuidesShell";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";
import CallBooking, { type CallDay } from "@/components/CallBooking";
import FaqSection from "@/components/FaqSection";
import PhoneMockup from "@/components/PhoneMockup";
import FitToBox from "@/components/FitToBox";
import FitToViewport from "@/components/FitToViewport";
import SkipOnPhone from "@/components/SkipOnPhone";
import KineJourneyDemo from "@/components/KineJourneyDemo";
import KinePhonePreview from "@/components/KinePhonePreview";
import { INTL_TAGS, type Locale } from "@/i18n/locales";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import {
  eurosFR,
  HIGHEST_PLATFORM_CENTS,
  LOWEST_PLATFORM_CENTS,
  firstMonthFreeLabel,
  firstMonthFreeActive,
} from "@/lib/billing/patientPlans";
import { listTakenCallSlots } from "@/lib/db/admin";
import { agendaBusy, agendaConnected } from "@/lib/googleAgenda";
import { callDate, callSource, callTime, openDays, videoRoom, type Range } from "@/lib/kineCalls";

// Page « premier appel » (2026-12-21) : réserver 10 minutes avec Philippe.
// Reprend l'accueil (Philippe : « s'appuyer sur ce qui est déjà dans notre
// app ») : en-tête, fond, téléphone et tableau de bord de démo, questions.
// Seule la réservation est nouvelle, avec les cartes et boutons de l'appli.
// Les guides y mènent avec ?s=guide-<slug>, visible ensuite dans /admin.
// Textes : home.kineCall. Horaires proposés : lib/kineCalls.ts.

const BUTTON = "rounded-full bg-blue-600 px-6 py-3 text-center font-medium text-white shadow-sm transition hover:bg-blue-700 active:scale-95";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.kineCall");
  const title = t("metaTitle");
  const description = t("metaDescription");
  const alternates = bilingualAlternates("/kine", await getLocale());
  return { title, description, alternates, openGraph: { type: "website", title, description, url: alternates.canonical, images: ["/opengraph-image"] } };
}

async function callDays(locale: Locale): Promise<CallDay[]> {
  // En cas de panne, la page s'affiche quand même : tout est revérifié à la réservation.
  const [taken, agenda] = await Promise.all([
    listTakenCallSlots().catch((e): number[] => (console.error("[kine] heures prises indisponibles", e), [])),
    agendaBusy().catch((e): Range[] => (console.error("[kine] agenda indisponible", e), [])),
  ]);
  const part = (iso: string, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(INTL_TAGS[locale as Locale], { timeZone: "Europe/Paris", ...o }).format(Date.parse(iso));
  return openDays(new Date().getTime(), taken, agenda).map(({ day, slots }) => ({
    day,
    weekday: part(slots[0], { weekday: "short" }),
    date: part(slots[0], { day: "numeric", month: "short" }),
    long: callDate(slots[0], locale),
    slots: slots.map((iso) => ({ iso, time: callTime(iso, locale) })),
  }));
}

export default async function KineCallPage({ searchParams }: { searchParams: Promise<{ s?: string | string[] }> }) {
  const t = await getTranslations("home.kineCall");
  const tHome = await getTranslations("home.landing");
  const locale = (await getLocale()) as Locale;
  const source = callSource((await searchParams).s);
  const [days, connected] = await Promise.all([callDays(locale), agendaConnected()]);
  const pilot = firstMonthFreeActive();
  const date = firstMonthFreeLabel(locale);
  const prices = { low: eurosFR(LOWEST_PLATFORM_CENTS, locale), high: eurosFR(HIGHEST_PLATFORM_CENTS, locale) };
  const legalGuide = localizedHref("/guides/acte-hors-nomenclature-kine", locale);

  const questions: { question: string; answer: React.ReactNode }[] = [
    { question: t("questions.pay.q"), answer: pilot ? t("questions.pay.aPilot", { ...prices, date }) : t("questions.pay.a", prices) },
    { question: t("questions.tool.q"), answer: t("questions.tool.a") },
    {
      question: t("questions.legal.q"),
      answer: t.rich("questions.legal.a", {
        link: (c) => (
          <Link href={legalGuide} className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900">
            {c}
          </Link>
        ),
      }),
    },
    { question: t("questions.data.q"), answer: t("questions.data.a") },
  ];

  return (
    <GuidesShell>
      <JsonLd
        data={graph(
          {
            "@type": "ContactPage",
            name: t("metaTitle"),
            description: t("metaDescription"),
            url: bilingualAlternates("/kine", locale).canonical,
            inLanguage: locale === "fr" ? "fr-FR" : locale,
            about: { "@id": `${siteConfig.url}/#application` },
            isPartOf: { "@id": `${siteConfig.url}/#site` },
          },
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("metaTitle"), url: bilingualAlternates("/kine", locale).canonical },
          ]),
        )}
      />
      <main className="mx-auto max-w-6xl px-6">
        {/* Même grille que le haut de l'accueil ; la réservation remplace les boutons. */}
        <section className="flex flex-col gap-4 pb-4 pt-20 sm:pt-28 lg:min-h-dvh lg:grid lg:grid-cols-[minmax(0,41rem)_18rem] lg:content-center lg:items-center lg:justify-center lg:gap-16 lg:pb-6 lg:pt-24 lg:short:h-dvh lg:short:grid-rows-[minmax(0,1fr)] lg:short:pt-20">
          <div>
            <h1 className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.6rem] lg:text-[2.75rem] lg:short:text-[2.3rem] phone-land:text-[1.6rem]">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-600 max-sm:mt-2 max-sm:text-[15px] max-sm:leading-snug sm:text-lg lg:short:text-base">
              {t("lead")}
            </p>
            <div id="reserver" className="relative mt-6 scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-sm max-sm:mt-4 max-sm:p-4 lg:short:mt-5">
              <CallBooking days={days} source={source} video={connected || videoRoom(process.env.KINE_CALL_URL) !== null} />
            </div>
          </div>
          <FitToBox width={280} height={620} className="min-h-0 max-lg:hidden lg:h-[620px] lg:short:h-full lg:short:self-stretch">
            <SkipOnPhone>
              <PhoneMockup href="/demo/patient" cta={tHome("tryDemo")} />
            </SkipOnPhone>
          </FitToBox>
        </section>

        {/* Le tableau de bord de démo, comme sur l'accueil. */}
        <section className="mt-16 sm:mt-24">
          <div className="mx-auto max-w-2xl text-center sm:short:max-w-5xl">
            <h2 className="font-display text-xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">{tHome("kineTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-600 sm:mt-4 sm:text-lg sm:short:mt-1 sm:short:text-sm">{tHome("kineBody")}</p>
          </div>
          <FitToViewport stable className="mx-auto mt-4 max-w-7xl max-sm:hidden sm:mt-12 sm:short:mt-4 lg:-mx-6 min-[1240px]:-mx-16 phone-land:mt-2 phone-land:block phone-land:max-w-[calc((100dvh-10.5rem)*1.65)]">
            <SkipOnPhone>
              <KineJourneyDemo />
            </SkipOnPhone>
          </FitToViewport>
          <div className="mt-5 sm:hidden phone-land:hidden">
            <KinePhonePreview />
          </div>
        </section>

        <section className="my-24 grid gap-x-12 gap-y-6 max-sm:my-16 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-display text-xl font-semibold leading-tight text-slate-900 sm:text-3xl phone-land:text-xl">{t("questionsTitle")}</h2>
            <a href="#reserver" className={`mt-6 inline-block max-lg:hidden ${BUTTON}`}>
              {t("endButton")}
            </a>
          </div>
          <FaqSection questions={questions} />
          <a href="#reserver" className={`lg:hidden ${BUTTON}`}>
            {t("endButton")}
          </a>
        </section>
      </main>
    </GuidesShell>
  );
}
