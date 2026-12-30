import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WaitlistForm from "@/components/WaitlistForm";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { localizedHref } from "@/lib/i18n/localizedPaths";
import { guideCta } from "@/lib/content/guideCta";
import { accountRel } from "@/lib/seo/links";

// Cadre des pages /guides : fond uni (le bandeau bleu vient de chaque page),
// même en-tête et même pied de page, pour que les guides fassent partie du site.
export default function GuidesShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-[#f6f8fd] text-slate-800">
      <div className="relative z-10">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}

/** Lien vers la page « premier appel » (/kine), avec la page d'origine (lue dans /admin). */
async function kineCallHref(source: string) {
  return `${localizedHref("/kine", await getLocale())}?s=${source}`;
}

/**
 * Bloc final sombre, identique à celui du bas de l'accueil (#liste-attente) :
 * pour un kiné, liste d'attente avant le lancement ou création de compte après ;
 * pour un patient, accès à son espace.
 */
export async function GuideCta({ audience, source = "guides" }: { audience: "kine" | "patient"; source?: string }) {
  const t = await getTranslations("home.landing");
  const tg = await getTranslations("home.guides");
  const patient = audience === "patient";
  const title = patient ? tg("patientCtaTitle") : SIGNUPS_OPEN ? t("finalTitleOpen") : t("finalTitleWaitlist");
  const body = patient ? tg("patientCtaBody") : SIGNUPS_OPEN ? t("finalBodyOpen") : t("finalBodyWaitlist");
  return (
    <div className="rounded-[1.75rem] bg-brand px-8 py-12 max-sm:px-6 max-sm:py-9 sm:px-14 sm:py-14">
      <h2 className="font-display max-w-xl text-balance text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-lg text-pretty text-lg leading-relaxed text-blue-100">{body}</p>
      {patient || SIGNUPS_OPEN ? (
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Link
            href={patient ? "/login" : "/signup/kine"}
            rel="nofollow"
            prefetch
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition-[background-color,scale] duration-150 ease-out hover:bg-blue-50 active:scale-[0.97]"
          >
            {patient ? t("signIn") : t("createKineAccount")}
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
          {!patient && (
            <Link href={await kineCallHref(source)} className="px-3 py-2 text-sm font-medium text-white underline underline-offset-4">
              {tg("inlineKineCall")}
            </Link>
          )}
          {patient && (
            <Link href="/signup/patient" rel="nofollow" className="px-3 py-2 text-sm font-medium text-white underline underline-offset-4">
              {tg("patientCtaNotInvited")}
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-8 max-w-md">
          <WaitlistForm />
          <p className="mt-5 text-sm text-blue-100">
            {t("haveAccount")}{" "}
            <Link href="/login" rel="nofollow" className="font-medium text-white underline-offset-4 hover:underline">
              {t("signIn")}
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * Bouton propre au sujet du guide (2026-12-21) : le même texte partout ne
 * disait rien à qui cherche une cotation ou un prix. Kiné : la démo d'abord,
 * ouverte sur l'écran qui répond au sujet (l'en-tête propose déjà le compte) ;
 * patient : il ne peut pas s'inscrire seul, donc le message pour son kiné.
 */
export async function GuideTopicCta({ slug, audience, className = "" }: { slug: string; audience: "kine" | "patient"; className?: string }) {
  const t = await getTranslations("home.guides");
  if (!SIGNUPS_OPEN) return null;
  const patient = audience === "patient";
  const { topic, screen } = guideCta(slug, audience);
  const links = patient
    ? [{ href: "/demo/patient", label: t("ctaPatientDemo") }]
    : [
        { href: "/signup/kine", label: t("inlineKineButton") },
        { href: await kineCallHref(`guide-${slug}`), label: t("inlineKineCall") },
      ];
  return (
    <aside className={`rounded-xl bg-white p-5 ring-1 ring-line ${className}`}>
      <p className="font-display text-lg font-semibold leading-snug text-slate-900">{t(`cta.${topic}.title`)}</p>
      <p className="mt-1.5 text-[0.95rem] leading-snug text-slate-600">{t(`cta.${topic}.body`)}</p>
      <Link
        href={patient ? "/signup/patient" : `/demo/kine${screen ? `?ecran=${screen}` : ""}`}
        rel={patient ? "nofollow" : undefined}
        className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-blue-600 px-5 py-2.5 text-center text-sm font-medium text-white transition-[background-color,scale] duration-150 ease-out hover:bg-blue-700 active:scale-[0.97]"
      >
        {patient ? t("inlinePatientButton") : t("ctaDemo")}
        <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} />
      </Link>
      <div className="mt-2 flex flex-wrap justify-center gap-x-4 text-sm font-medium">
        {links.map((l) => (
          <Link key={l.href} href={l.href} rel={accountRel(l.href)} className="py-1.5 text-blue-600 underline-offset-4 hover:underline">
            {l.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
