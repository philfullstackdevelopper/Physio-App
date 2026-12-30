"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import AuthFrame from "@/components/AuthFrame";
import DemoIntentField from "@/components/DemoIntentField";
import SubmitButton from "@/components/SubmitButton";
import { instructorCountry } from "@/lib/billing/countries";
import { checkProfessionalId, professionalIdRule } from "@/lib/instructor/professionalId";
import { HEARD_FROM } from "@/lib/analytics/signupSource";
import { WAITLIST_HREF } from "@/lib/launchFlags";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 shadow-sm short:mt-1 short:py-2 transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10";

const OTHER_COUNTRY = "other";

// Deuxième et dernier écran de l'inscription kiné (2026-12-22) : prénom, nom,
// pays — et le numéro professionnel hors de France. Le reste (cabinet,
// adresse, RPPS, SIRET) est demandé avant l'activation des paiements.
// Affichage seul (données : page.tsx), pour pouvoir le prévisualiser sans
// connexion (/prototypes/patient-ecrans?ecran=cabinet).
export default function SignupOnboardingView({
  error,
  defaults,
  action,
  countries,
  invite = null,
}: {
  error?: string;
  /** `country` vide : le kiné doit choisir. */
  defaults: { first_name: string | null; last_name: string | null; country: string };
  action: (formData: FormData) => void | Promise<void>;
  /** Pays ouverts, nom déjà dans la langue de la page (page.tsx). */
  countries: { code: string; name: string }[];
  /** Cabinet du lien d'invitation d'un collègue, à confirmer. */
  invite?: { name: string } | null;
}) {
  const t = useTranslations("auth.cabinet");
  const [country, setCountry] = useState(defaults.country);
  const [proId, setProId] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const abroad = country !== "" && instructorCountry(country) !== "FR" && country !== OTHER_COUNTRY;
  const rule = professionalIdRule(country);
  const shownError = localError ?? error;

  return (
    // Même mise en page que la création du compte, juste avant (/signup/kine).
    <AuthFrame title={t("youTitle")} subtitle={t("youIntro")} back={false}>
            {shownError && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 short:mt-2 short:py-2">
                {shownError}
              </p>
            )}

            <form
              action={action}
              onSubmit={(e) => {
                // Vérifié ici d'abord : un numéro refusé ne vide pas le formulaire.
                if (!abroad) return;
                const check = checkProfessionalId(country, proId);
                if (check.ok) return;
                e.preventDefault();
                setLocalError(check.reason === "required" ? t("proIdRequired") : t("proIdFormat"));
              }}
              className="mt-6 flex flex-col gap-4 short:mt-4 short:gap-3"
            >
              <DemoIntentField />
              <div className="grid grid-cols-2 gap-3">
                <label>
                  <span className="text-sm font-medium text-slate-700">{t("firstNameLabel")}</span>
                  <input type="text" name="first_name" required maxLength={60} autoComplete="given-name" defaultValue={defaults.first_name ?? ""} className={fieldClass} />
                </label>
                <label>
                  <span className="text-sm font-medium text-slate-700">{t("lastNameLabel")}</span>
                  <input type="text" name="last_name" required maxLength={60} autoComplete="family-name" defaultValue={defaults.last_name ?? ""} className={fieldClass} />
                </label>
              </div>

              <label>
                <span className="text-sm font-medium text-slate-700">{t("countryLabel")}</span>
                <span className="relative block">
                  <select
                    name="country"
                    required
                    value={country}
                    onChange={(e) => {
                      setCountry(e.target.value);
                      setProId("");
                      setLocalError(null);
                    }}
                    className={`${fieldClass} appearance-none pr-10`}
                  >
                    <option value="" disabled>
                      {t("countryChoose")}
                    </option>
                    {countries.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                    <option value={OTHER_COUNTRY}>{t("countryOther")}</option>
                  </select>
                  <ChevronDown aria-hidden className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 text-slate-500 short:bottom-3" strokeWidth={1.75} />
                </span>
              </label>

              {country === OTHER_COUNTRY && (
                <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900">
                  {t("countryNotOpen")}{" "}
                  <Link href={WAITLIST_HREF} className="font-medium text-blue-700 hover:underline">
                    {t("countryWaitlist")}
                  </Link>
                </p>
              )}

              {abroad && (
                <label>
                  <span className="text-sm font-medium text-slate-700">{t(`proId.${rule.key}.label`)}</span>
                  <input
                    type="text"
                    name="professional_id"
                    required
                    value={proId}
                    onChange={(e) => {
                      setProId(e.target.value);
                      setLocalError(null);
                    }}
                    placeholder={t(`proId.${rule.key}.placeholder`)}
                    className={fieldClass}
                  />
                </label>
              )}

              {invite && (
                <label className="flex items-start gap-2.5 text-sm text-slate-700">
                  <input type="checkbox" name="join_invite" defaultChecked className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600" />
                  <span>{t("joinTitle", { name: invite.name })}</span>
                </label>
              )}

              {/* Facultatif (2026-12-30) : compté sans nom, jamais enregistré sur la fiche. */}
              <label>
                <span className="text-sm font-medium text-slate-700">{t("heardLabel")}</span>
                <span className="relative block">
                  <select name="heard_from" defaultValue="" className={`${fieldClass} appearance-none pr-10`}>
                    <option value="">{t("heardChoose")}</option>
                    {HEARD_FROM.map((h) => (
                      <option key={h} value={h}>
                        {t(`heard.${h}`)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 text-slate-500 short:bottom-3" strokeWidth={1.75} />
                </span>
              </label>

              {/* Désactivé pendant l'envoi : pas de double clic (audit du 2026-11-10). */}
              <SubmitButton
                disabled={country === OTHER_COUNTRY}
                pendingText={t("youSubmitting")}
                className="mt-2 h-[2.875rem] rounded-xl bg-brand font-medium text-white transition hover:bg-brand-dark active:scale-[0.98] short:mt-1"
              >
                {t("youSubmit")}
              </SubmitButton>
            </form>
    </AuthFrame>
  );
}
