import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WaitlistForm from "@/components/WaitlistForm";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { localizedHref } from "@/lib/i18n/localizedPaths";
import { guideCta } from "@/lib/content/guideCta";

// Cadre des pages /guides : même fond que l'accueil (halo bleu + grain),
// même en-tête et même pied de page, pour que les guides fassent partie du site.
export default function GuidesShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-[#f6f8fd] text-slate-800">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(1200px 800px at 85% -8%, rgba(37, 99, 235, 0.12) 0%, transparent 55%), radial-gradient(900px 650px at 4% 18%, rgba(37, 99, 235, 0.07) 0%, transparent 60%)",
        }}
      />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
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
    <div className="rounded-[2rem] bg-slate-900 px-8 py-12 text-center shadow-xl max-sm:px-5 max-sm:py-10 sm:px-14">
      <h2 className="font-display mx-auto max-w-xl text-2xl font-semibold leading-tight text-white sm:text-3xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-300">{body}</p>
      {patient || SIGNUPS_OPEN ? (
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={patient ? "/login" : "/signup/kine"}
            prefetch
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-6 py-3 font-medium text-slate-900 shadow-sm transition hover:bg-slate-100 active:scale-95"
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
            <Link href="/signup/patient" className="px-3 py-2 text-sm font-medium text-white underline underline-offset-4">
              {tg("patientCtaNotInvited")}
            </Link>
          )}
        </div>
      ) : (
        <div className="mx-auto mt-8 max-w-md">
          <WaitlistForm />
          <p className="mt-5 text-sm text-slate-400">
            {t("haveAccount")}{" "}
            <Link href="/login" className="font-medium text-white underline-offset-4 hover:underline">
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
    <aside className={`rounded-2xl border border-slate-200/70 bg-white p-5 ${className}`}>
      <p className="font-display text-lg font-semibold leading-snug text-slate-900">{t(`cta.${topic}.title`)}</p>
      <p className="mt-1.5 text-[0.95rem] leading-snug text-slate-600">{t(`cta.${topic}.body`)}</p>
      <Link
        href={patient ? "/signup/patient" : `/demo/kine${screen ? `?ecran=${screen}` : ""}`}
        className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-blue-600 px-5 py-2.5 text-center text-sm font-medium text-white transition hover:bg-blue-700 active:scale-[0.98]"
      >
        {patient ? t("inlinePatientButton") : t("ctaDemo")}
        <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} />
      </Link>
      <div className="mt-2 flex flex-wrap justify-center gap-x-4 text-sm font-medium">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="py-1.5 text-blue-600 underline-offset-4 hover:underline">
            {l.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
