import { Fragment } from "react";
import { getLocale } from "next-intl/server";
import { ProductLink } from "@/components/ProductPage";
import { COUNTRY_PAGES, COUNTRY_PATH } from "@/lib/content/countryPages";
import { COUNTRY_PAGES_FR, COUNTRY_PATH_FR } from "@/lib/content/countryPagesFr";
import { LOCAL_PAGES } from "@/lib/content/local";
import { localizedHref } from "@/lib/i18n/localizedPaths";

// Liens vers les pages « par pays » de la langue affichée (Fonctionnalités,
// Tarifs, À propos). Une page pays ajoutée apparaît ici toute seule.
export default async function CountryLinks({ intro }: { intro: string }) {
  const locale = await getLocale();
  // Langue qui a ses propres pages pays (/de, /nl…) : celles-là, pas les anglaises.
  const local = LOCAL_PAGES.filter((p) => p.locale === locale && p.page.hreflang);
  const links = local.length
    ? local.map((p) => ({ country: p.page.country, href: p.path }))
    : (locale === "fr" ? COUNTRY_PAGES_FR : COUNTRY_PAGES).map((c) => ({
        country: c.country,
        href: localizedHref(`${locale === "fr" ? COUNTRY_PATH_FR : COUNTRY_PATH}/${c.slug}`, locale),
      }));
  return (
    <p className="mt-4 leading-relaxed text-slate-700">
      {intro}{" "}
      {links.map((c, i) => (
        <Fragment key={c.href}>
          {i > 0 && ", "}
          <ProductLink href={c.href}>{c.country}</ProductLink>
        </Fragment>
      ))}
      .
    </p>
  );
}
