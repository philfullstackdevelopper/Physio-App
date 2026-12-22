import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { cabinetByInvite } from "@/lib/db/cabinets";
import { CABINET_INVITE_COOKIE, parseInviteCookie } from "@/lib/cabinet/inviteCookie";
import { COUNTRIES } from "@/lib/billing/countries";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import SignupOnboardingView from "./SignupOnboardingView";
import { saveInstructorOnboarding } from "./actions";

function regionName(code: string, locale: Locale): string {
  try {
    return new Intl.DisplayNames([intlTag(locale)], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
// Page technique : rien à référencer dans les moteurs de recherche.
export const metadata = { robots: { index: false, follow: false } };

// Deuxième écran de l'inscription kiné (2026-12-22) : prénom, nom, pays, juste
// après la création du compte (app/signup/finalize a déjà créé la fiche, « en
// attente »). Une simple lecture de SA fiche (règle instructors_select_own).
export default async function SignupOnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const locale = (await getLocale()) as Locale;
  const user = await requireUser();
  const supabase = await createClient();

  const { data: instructor } = await supabase
    .from("instructors")
    .select("status, full_name, cabinet_name")
    .eq("id", user.id)
    .maybeSingle();

  if (!instructor) redirect("/signup/kine");
  // Déjà terminé, refusé ou suspendu : /dashboard montre l'espace ou le bon
  // message. (« En attente » avec un cabinet = ancienne inscription : validée
  // par /dashboard.)
  if (instructor.status !== "pending" || instructor.cabinet_name) redirect("/dashboard");

  // Nom pré-rempli (Google), sauf s'il ne vaut que le début de l'e-mail (nom
  // par défaut quand Clerk ne l'a pas demandé) : le kiné le tape alors lui-même.
  const fullName = ((instructor.full_name as string | null) ?? "").trim();
  const isEmailPrefix = !!user.email && fullName === user.email.split("@")[0];
  const [first, ...rest] = isEmailPrefix ? [] : fullName.split(/\s+/);

  const token = parseInviteCookie((await cookies()).get(CABINET_INVITE_COOKIE)?.value);
  const invite = token ? await cabinetByInvite(token).catch(() => null) : null;

  return (
    <SignupOnboardingView
      error={error}
      defaults={{
        first_name: first ?? null,
        last_name: rest.join(" ") || null,
        // Appli en français : France proposée. Dans une autre langue, le kiné
        // choisit (son pays fixe sa monnaie et son compte Stripe).
        country: locale === "fr" ? "FR" : "",
      }}
      countries={[
        { code: "FR", name: regionName("FR", locale) },
        ...COUNTRIES.filter((c) => c.enabled && c.code !== "FR")
          .map((c) => ({ code: c.code, name: regionName(c.code, locale) }))
          .sort((a, b) => a.name.localeCompare(b.name, locale)),
      ]}
      invite={invite ? { name: invite.name } : null}
      action={saveInstructorOnboarding}
    />
  );
}
