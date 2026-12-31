import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { localizedHref } from "@/lib/i18n/localizedPaths";
import { findGuide } from "@/lib/content/guides";
import { LOCAL_PAGES } from "@/lib/content/local";
import { LogoLockup } from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { SIGNUPS_OPEN, WAITLIST_HREF } from "@/lib/launchFlags";
import { accountRel } from "@/lib/seo/links";
import { SAME_AS } from "@/lib/seo/structuredData";

// Libellés : messages/<langue>/home.json (home.footer).
const COLUMNS = [
  {
    title: "product",
    // « Comment ça marche » retiré : la section n'existe plus (Philippe, 2026-11-06 : audit, on allège).
    links: [
      { href: "/#comparaison", label: "comparison" },
      // Page « logiciel d'exercices » (2026-12-30) : la page à faire monter sur Google.
      { href: "/logiciel-exercices-kine", label: "hub" },
      { href: "/fonctionnalites", label: "features" },
      { href: "/tarifs", label: "pricing" },
      { href: "/a-propos", label: "about" },
      { href: "/guides", label: "guides" },
      // Fiches d'exercices en vidéo (2026-12-31), en français seulement.
      { href: "/exercices", label: "exercises" },
      { href: "/fiches-patients", label: "handouts" },
      { href: "/presse", label: "press" },
      // Démo sans compte : liée depuis toutes les pages publiques (SEO, 2026-11-25).
      { href: "/demo", label: "demo" },
    ],
  },
  {
    title: "space",
    links: [
      { href: "/login", label: "patientLogin" },
      SIGNUPS_OPEN
        ? { href: "/signup/kine", label: "createKineAccount" }
        : { href: WAITLIST_HREF, label: "waitlist" },
      { href: "/#faq", label: "faq" },
    ],
  },
  {
    title: "legal",
    links: [
      { href: "/cgu", label: "cgu" },
      { href: "/confidentialite", label: "privacy" },
      { href: "/mentions-legales", label: "legalNotice" },
    ],
  },
];

// Guides les plus cherchés, liés depuis toutes les pages publiques (fr et en).
// En de, nl et ja, le pied de page liste les articles écrits pour ces langues.
const MAIN_GUIDES = {
  fr: [
    // Pages où l'on choisit un logiciel d'abord : ce sont elles qui amènent des kinés (2026-12-30).
    "comparatif-logiciel-exercices-kine",
    "logiciel-exercices-kine-gratuit",
    "alternative-physitrack",
    "prix-seance-kine",
    "cotation-kine-ngap-2026",
    "ordonnance-kine-validite-nombre-seances",
    "forfait-fami-kine",
    "kine-tiers-payant",
    "remboursement-seance-kine",
    "salaire-kine",
  ],
  en: [
    "comparatif-logiciel-exercices-kine",
    "logiciel-exercices-kine-gratuit",
    "prix-seance-kine",
    "kine-sans-ordonnance-acces-direct",
    "alternative-physitrack",
    "alternative-wibbi-physiotec",
    "prix-seance-kine-prive-royaume-uni",
    "remboursement-seance-kine",
  ],
} as const;

export default function SiteFooter() {
  const t = useTranslations("home.footer");
  const locale = useLocale();
  // Articles écrits dans la langue affichée (/de, /nl…) : sans ce lien, aucune
  // page du site ne menait à eux et Google les voyait à peine (2026-12-25).
  const articles =
    locale === "fr" || locale === "en"
      ? MAIN_GUIDES[locale].flatMap((slug) => {
          const guide = findGuide(slug);
          return guide ? [{ path: localizedHref(`/guides/${slug}`, locale), title: guide.text[locale].title }] : [];
        })
      : LOCAL_PAGES.filter((p) => p.locale === locale).map(({ path, page }) => ({ path, title: page.title }));
  return (
    <footer className="border-t border-slate-200/70 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={localizedHref("/", locale)} className="flex items-center gap-2.5">
            <LogoLockup height={40} />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
            {t("tagline")}
          </p>
          {/* Ligne de texte simple (2026-10-16) : la pastille à point vert, sur
              deux lignes en étroit, « faisait bugué ». */}
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">
            {t("hosting")}
          </p>
          {/* Une ligne datée, tirée de l'historique réel du projet : montre un
              produit vivant, tenu par des gens (2026-10-10). À mettre à jour
              à chaque évolution visible. */}
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">
            {t.rich("changelog", { b: (c) => <span className="font-semibold text-slate-600">{c}</span> })}
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold text-slate-900">
              {t(`columns.${col.title}`)}
            </p>
            <ul className="mt-4 space-y-2.5">
              {col.links.filter((l) => (l.label !== "hub" || locale === "fr" || locale === "en") && (l.label !== "exercises" || locale === "fr")).map((l) => (
                <li key={l.label}>
                  <Link
                    href={localizedHref(l.href, locale)}
                    rel={accountRel(l.href)}
                    // Pages préparées dès que le pied de page est visible
                    // (les textes légaux, rarement ouverts : au clic).
                    prefetch={col.title === "legal" ? null : true}
                    className="text-sm text-slate-600 transition hover:text-blue-700"
                  >
                    {t(`links.${l.label}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {articles.length > 0 && (
        <nav aria-label={t("links.guides")} className="mx-auto max-w-6xl px-6 pb-10">
          <p className="text-sm font-semibold text-slate-900">{t("links.guides")}</p>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
            {articles.map(({ path, title }) => (
              <li key={path}>
                <Link href={path} prefetch={false} className="text-sm text-slate-600 transition hover:text-blue-700">
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="border-t border-slate-100 py-5">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Sélecteur de langue sur téléphone seulement : l'en-tête n'a pas
              la place à cette largeur (PC et tablette : dans l'en-tête). */}
          <LanguageSwitcher className="mx-auto mb-2 sm:hidden" />
          <p className="text-center text-xs text-slate-500 sm:text-left">
            {t("copyright")}
            {/* Pages officielles d'EasyPhysio (aussi dans SAME_AS, lib/seo/structuredData.ts) :
                relie la marque à ses profils pour Google. Nom propre, non traduit. */}
            {SAME_AS.map((url) => (
              <a key={url} href={url} target="_blank" rel="me noopener noreferrer" className="ml-3 underline hover:text-slate-700">
                {new URL(url).hostname.replace(/^www\./, "").replace(/\.com$/, "").replace(/^linkedin$/, "LinkedIn").replace(/^instagram$/, "Instagram")}
              </a>
            ))}
          </p>
          <p className="text-center text-xs text-slate-500 sm:text-right">
            {t("illustrations")}{" "}
            <a href="https://injurymap.com" target="_blank" rel="nofollow noopener noreferrer" className="underline hover:text-slate-700">
              Injurymap
            </a>{" "}
            (CC BY 4.0)
          </p>
        </div>
      </div>
    </footer>
  );
}
