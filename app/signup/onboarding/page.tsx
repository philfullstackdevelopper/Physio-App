import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import SignupOnboardingView from "./SignupOnboardingView";
import { saveInstructorOnboarding } from "./actions";
import { getLocale } from "next-intl/server";
import { COUNTRIES } from "@/lib/billing/countries";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";

function regionName(code: string, locale: Locale): string {
  try {
    return new Intl.DisplayNames([intlTag(locale)], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
// Page technique : rien à référencer dans les moteurs de recherche.
export const metadata = { robots: { index: false, follow: false } };

// Cabinet/practice details, asked once right after Clerk signup (see
// app/signup/finalize/page.tsx) and before the "en attente" screen — gives
// the admin approval screen (app/admin/page.tsx) enough to manually verify a
// new kiné, and puts the RPPS number on file for the automatic Annuaire
// Santé check once ESANTE_API_KEY exists (lib/instructor/rppsVerification.ts).
//
// A plain self-read (instructors_select_own already covers it) — by the time
// this page renders, app/signup/finalize/page.tsx has already created the
// row this reads.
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
    .select("status, full_name, cabinet_name, cabinet_address, phone, rpps_number, siret, country, professional_id")
    .eq("id", user.id)
    .maybeSingle();

  if (!instructor) redirect("/signup/kine");
  // Already completed — don't let a bookmarked/back-navigated link re-open
  // this step (also whichever screen is next: approved goes straight in).
  if (instructor.cabinet_name) {
    redirect("/dashboard");
  }

  // Nom pré-rempli, sauf s'il ne vaut que le début de l'e-mail (nom par défaut
  // quand Clerk ne l'a pas demandé) : le kiné le tape alors lui-même.
  const fullName = ((instructor.full_name as string | null) ?? "").trim();
  const isEmailPrefix = !!user.email && fullName === user.email.split("@")[0];
  const [first, ...rest] = isEmailPrefix ? [] : fullName.split(/\s+/);

  return (
    <SignupOnboardingView
      error={error}
      defaults={{
        first_name: first ?? null,
        last_name: rest.join(" ") || null,
        cabinet_name: (instructor.cabinet_name as string | null) ?? null,
        cabinet_address: (instructor.cabinet_address as string | null) ?? null,
        phone: (instructor.phone as string | null) ?? null,
        rpps_number: (instructor.rpps_number as string | null) ?? null,
        siret: (instructor.siret as string | null) ?? null,
        country: (instructor.country as string | null) ?? "FR",
        professional_id: (instructor.professional_id as string | null) ?? null,
      }}
      countries={[
        { code: "FR", name: regionName("FR", locale) },
        ...COUNTRIES.filter((c) => c.enabled && c.code !== "FR")
          .map((c) => ({ code: c.code, name: regionName(c.code, locale) }))
          .sort((a, b) => a.name.localeCompare(b.name, locale)),
      ]}
      action={saveInstructorOnboarding}
    />
  );
}
