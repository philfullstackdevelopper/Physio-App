import { siteConfig } from "@/lib/site";
import { AUTHOR } from "@/lib/seo/author";
import { KINE_FOLLOW_UP_CENTS, LOWEST_PLATFORM_CENTS, HIGHEST_PLATFORM_CENTS } from "@/lib/billing/patientPlans";

// Données structurées (schema.org, JSON-LD) lues par Google, Bing et les
// assistants IA : qui est EasyPhysio, ce que fait l'appli, combien elle coûte.
// Elles ne s'affichent pas : elles décrivent la page aux moteurs. Tout ce qui
// est écrit ici doit rester VRAI et identique à ce que la page montre (règle
// Google) — aucun avis ni note inventés (Philippe n'a pas encore d'avis réels).

const ORG_ID = `${siteConfig.url}/#organisation`;
const SITE_ID = `${siteConfig.url}/#site`;

/** Comptes publics d'EasyPhysio (à compléter quand ils existent : LinkedIn, Instagram…). */
export const SAME_AS: string[] = [
  "https://www.linkedin.com/company/easyphysio-fr/", // créée le 2026-11-16
  "https://www.instagram.com/easyphysio.fr/", // créé le 2026-11-16 (compte pro, contact@easyphysio.fr)
  "https://www.facebook.com/profile.php?id=61597183929976", // Page « EasyPhysio », créée le 2026-12-09
];

/** Prix publics : gratuit pour le kiné, abonnement du patient. */
function offers() {
  const euros = (c: number) => (c / 100).toFixed(2);
  return [
    {
      "@type": "Offer",
      name: "Kinésithérapeute",
      price: "0",
      priceCurrency: "EUR",
      description: "Gratuit pour le kiné, sans abonnement, nombre de patients illimité.",
    },
    {
      "@type": "AggregateOffer",
      name: "Accès du patient à l'application",
      lowPrice: euros(LOWEST_PLATFORM_CENTS),
      highPrice: euros(HIGHEST_PLATFORM_CENTS),
      priceCurrency: "EUR",
      // Même formulation que la FAQ et les guides : depuis le 2026-11-19 le
      // kiné fixe son prix (KINE_FOLLOW_UP_CENTS = prix par défaut).
      description: `Abonnement mensuel du patient selon l'engagement, plus le prix du programme fixé par son kiné (${euros(KINE_FOLLOW_UP_CENTS)} € par mois par défaut), versé directement au kiné les mois où il met à jour le programme.`,
    },
  ];
}

/** L'auteur et fondateur : une seule personne pour toutes les pages (« @id » commun). */
export function personLd(locale: string) {
  return {
    "@type": "Person",
    "@id": `${siteConfig.url}/#${AUTHOR.anchor}`,
    name: AUTHOR.name,
    url: `${siteConfig.url}${locale === "en" ? "/en/about" : "/a-propos"}`,
    image: `${siteConfig.url}${AUTHOR.photo}`,
    sameAs: [AUTHOR.linkedin],
  };
}

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: ["Easy Physio", "Easyphysio", "EasyPhysio.fr"],
    url: siteConfig.url,
    logo: `${siteConfig.url}/app-icons/icon-512.png`,
    description:
      "Application de suivi d'exercices pour les kinésithérapeutes et leurs patients : programmes d'exercices, séances guidées en vidéo et suivi entre deux rendez-vous.",
    // Une recherche « easyphysio » montrait un cabinet de kiné allemand du
    // même nom (2026-12-09) : on dit clairement qui est cette entreprise —
    // éditeur de logiciel français, identifié par son SIREN (déjà publié dans
    // les mentions légales), et pas un cabinet de kinésithérapie.
    legalName: "Philippe Maupain Moran (EI), nom commercial EasyPhysio",
    disambiguatingDescription:
      "Éditeur français de l'application EasyPhysio (logiciel d'exercices pour kinésithérapeutes). Ce n'est pas un cabinet de kinésithérapie.",
    identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: "132628306" },
    address: { "@type": "PostalAddress", addressLocality: "Cergy", postalCode: "95000", addressCountry: "FR" },
    email: "contact@easyphysio.fr",
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "contact@easyphysio.fr", availableLanguage: ["fr", "en"] },
    founder: personLd("fr"),
    foundingDate: "2026",
    knowsAbout: ["kinésithérapie", "rééducation", "programme d'exercices à domicile", "home exercise programme"],
    // Inscriptions ouvertes dans la plupart des pays depuis décembre 2026.
    areaServed: "Worldwide",
    makesOffer: offers(),
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };
}

export function websiteLd(locale: string) {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: siteConfig.name,
    alternateName: ["Easy Physio", "easyphysio.fr"],
    url: `${siteConfig.url}/`,
    inLanguage: locale === "fr" ? "fr-FR" : locale,
    publisher: { "@id": ORG_ID },
  };
}

/**
 * La page elle-même. Remplace « SoftwareApplication » (2026-12-30) : Google
 * exige de vraies notes d'utilisateurs avec ce type, et nous n'en avons pas
 * encore. À remettre le jour où de vrais avis existent, avec leurs notes.
 */
export function webPageLd(p: { url: string; name: string; description: string; locale: string; type?: "WebPage" | "AboutPage" }) {
  return {
    "@type": p.type ?? "WebPage",
    "@id": `${p.url}#page`,
    url: p.url,
    name: p.name,
    description: p.description,
    inLanguage: p.locale === "fr" ? "fr-FR" : p.locale,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
  };
}

export function faqLd(items: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

export function articleLd(a: { url: string; title: string; description: string; published: string; updated: string; locale: "fr" | "en"; image?: string }) {
  return {
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: a.url,
    mainEntityOfPage: a.url,
    datePublished: a.published,
    dateModified: a.updated,
    inLanguage: a.locale === "fr" ? "fr-FR" : a.locale,
    author: { ...personLd(a.locale), worksFor: { "@id": ORG_ID } },
    publisher: { "@id": ORG_ID },
    image: a.image ?? `${siteConfig.url}/opengraph-image`,
  };
}

/** Vidéo montrée sur la page (résultats « vidéos » de Google). */
export function videoLd(v: { name: string; description: string; src: string; poster: string; seconds: number; uploaded: string; page: string }) {
  return {
    "@type": "VideoObject",
    "@id": `${v.page}#video`,
    name: v.name,
    description: v.description,
    contentUrl: v.src,
    thumbnailUrl: v.poster,
    uploadDate: `${v.uploaded}T12:00:00+01:00`,
    duration: `PT${v.seconds}S`,
    inLanguage: "fr-FR",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

/** Liste de logiciels comparés, dans l'ordre du tableau (ce n'est pas un classement). */
export function itemListLd(p: { url: string; name: string; items: string[] }) {
  return {
    "@type": "ItemList",
    "@id": `${p.url}#liste`,
    name: p.name,
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: p.items.length,
    itemListElement: p.items.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
  };
}

/** Un seul bloc JSON-LD qui regroupe plusieurs objets. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
