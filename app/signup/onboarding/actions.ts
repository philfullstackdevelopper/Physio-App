"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { setInstructorStatus } from "@/lib/db/admin";
import { joinCabinetByInvite } from "@/lib/db/cabinets";
import { CABINET_INVITE_COOKIE, parseInviteCookie } from "@/lib/cabinet/inviteCookie";
import { friendlyDbError } from "@/lib/format/dbError";
import { trackServer } from "@/lib/analytics/serverTrack";
import { parseHeardFrom } from "@/lib/analytics/signupSource";
import { alertKineSignup } from "@/lib/alerts/discord";
import { instructorCountry, isCountryEnabled } from "@/lib/billing/countries";
import { isDemoIntent } from "@/lib/signup/demoIntent";
import { checkProfessionalId } from "@/lib/instructor/professionalId";

// Fin de l'inscription kiné (2026-12-22) : prénom, nom, pays, et le numéro
// professionnel hors de France. Les coordonnées du cabinet viennent plus tard
// (app/dashboard/facturation/coordonnees).
//
// Les champs passent par la session du kiné (règle instructors_update_own).
// Le passage à « approved » est écrit à part par le serveur
// (setInstructorStatus) : l'écrire avec la session du kiné permettrait à
// n'importe qui de se valider lui-même en appelant PostgREST directement.
export async function saveInstructorOnboarding(formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: instructor } = await supabase.from("instructors").select("status").eq("id", user.id).maybeSingle();

  // Seul un compte encore « en attente » passe par ici : un compte refusé ou
  // suspendu ne doit pas pouvoir se faire ré-approuver en renvoyant ce
  // formulaire (audit du 2026-10-07) ; /dashboard affiche le bon message.
  if (!instructor) redirect("/signup");
  if (instructor.status !== "pending") redirect("/dashboard");

  const t = await getTranslations("auth.cabinet");
  const fail = (message: string): never => redirect(`/signup/onboarding?error=${encodeURIComponent(message)}`);

  const firstName = String(formData.get("first_name") ?? "").trim().slice(0, 60);
  const lastName = String(formData.get("last_name") ?? "").trim().slice(0, 60);
  if (!firstName || !lastName) fail(t("errorName"));
  const fullName = `${firstName} ${lastName}`;

  // Pays d'exercice (migration 0101) : seulement un pays ouvert ; hors France,
  // numéro professionnel obligatoire, format vérifié s'il existe une règle.
  const country = String(formData.get("country") ?? "").toUpperCase();
  if (!isCountryEnabled(country)) fail(t("countryNotOpen"));
  let professionalId: string | null = null;
  if (instructorCountry(country) !== "FR") {
    const check = checkProfessionalId(country, String(formData.get("professional_id") ?? ""));
    if (check.ok) professionalId = check.value;
    else fail(check.reason === "required" ? t("proIdRequired") : t("proIdFormat"));
  }

  const { error } = await supabase
    .from("instructors")
    .update({ full_name: fullName, country, professional_id: professionalId })
    .eq("id", user.id);
  if (error) fail(friendlyDbError(error, undefined, await getTranslations("dashboard.lib")));

  await setInstructorStatus(user.id, "approved");

  // Invitation d'un collègue, si la case est restée cochée. Jamais bloquant :
  // le lien peut être rouvert, et « Mon cabinet » reste disponible.
  const cookieStore = await cookies();
  const token = parseInviteCookie(cookieStore.get(CABINET_INVITE_COOKIE)?.value);
  if (token && formData.get("join_invite") === "on") {
    try {
      await joinCabinetByInvite(user.id, token);
    } catch (e) {
      console.error("inscription : cabinet du lien d'invitation non rejoint", e);
    }
  }
  cookieStore.delete(CABINET_INVITE_COOKIE);

  await trackServer("kine_inscription_terminee", { etape: "nom_pays", connu_par: parseHeardFrom(formData.get("heard_from")) });
  await alertKineSignup("terminee", { name: fullName });
  // Page de passage (chargement complet) plutôt qu'une navigation interne
  // vers /dashboard, qui pouvait laisser un écran blanc (2026-11-04).
  // Venu de la démo : /apres-connexion ouvre l'écran qu'il y utilisait.
  const suite = formData.get("suite");
  redirect(isDemoIntent(suite) ? `/apres-connexion?suite=${suite}` : "/apres-connexion");
}
