import { Fragment } from "react";
import { getLocale } from "next-intl/server";
import { ProductLink } from "@/components/ProductPage";
import { COUNTRY_PAGES, COUNTRY_PATH } from "@/lib/content/countryPages";
import { COUNTRY_PAGES_FR, COUNTRY_PATH_FR } from "@/lib/content/countryPagesFr";
import { localizedHref } from "@/lib/i18n/localizedPaths";

// Liens vers les pages « par pays » de la langue affichée (Fonctionnalités,
// Tarifs, À propos). Une page pays ajoutée apparaît ici toute seule.
export default async function CountryLinks({ intro }: { intro: string }) {
  const locale = await getLocale();
  const pages = locale === "fr" ? COUNTRY_PAGES_FR : COUNTRY_PAGES;
  const path = locale === "fr" ? COUNTRY_PATH_FR : COUNTRY_PATH;
  return (
    <p className="mt-4 leading-relaxed text-slate-700">
      {intro}{" "}
      {pages.map((c, i) => (
        <Fragment key={c.slug}>
          {i > 0 && ", "}
          <ProductLink href={localizedHref(`${path}/${c.slug}`, locale)}>{c.country}</ProductLink>
        </Fragment>
      ))}
      .
    </p>
  );
}
