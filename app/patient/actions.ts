"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { friendlyDbError } from "@/lib/format/dbError";
import { notifyNewMessage } from "@/lib/push/notify";
import { currentPatientAccess } from "@/lib/patient/patientGate";
import { getTranslations } from "next-intl/server";
import { alertPatient } from "@/lib/alerts/discord";

// First step of patient onboarding, gated in app/patient/layout.tsx.
// patients_update_by_instructor is the only ordinary UPDATE policy on
// `patients` (see supabase/migrations/0001) — a patient has no RLS path to
// write their own row directly, so this goes through the narrow
// accept_patient_terms() RPC instead (supabase/migrations/0057), which only
// ever touches terms_accepted_at and only for the calling patient's own id.
// Renvoie l'erreur au formulaire (useActionState dans PatientWelcomeGate) au
// lieu de rediriger vers /patient?error=… : la barrière CGU s'affiche à la
// place de la page, qui ne lisait jamais ce paramètre — l'échec était muet
// (Philippe, 2026-10-07).
//
// Pas de revalidatePath ici (2026-10-10) : il faisait re-rendre /patient dans
// la réponse de l'action, dont la mise en page redirige alors vers
// /patient/onboarding — navigation « en douceur » qui réutilisait une mise en
// page vide : ÉCRAN BLANC juste après « J'accepte et je continue », jusqu'au
// rechargement. La barrière (PatientWelcomeGate) fait à la place un vrai
// chargement de page dès que `accepted` est vrai.
export async function acceptTerms(): Promise<{ error: string | null; accepted?: boolean }> {
  const supabase = await createClient();
  const user = await requireUser(supabase);

  // Avant : pour savoir si c'est la PREMIÈRE acceptation (= le patient vient
  // de créer son compte) et le nom de son kiné, pour l'alerte Discord.
  const { data: before } = await supabase
    .from("patients")
    .select("terms_accepted_at, instructors ( full_name )")
    .eq("id", user.id)
    .maybeSingle();

  const { error } = await supabase.rpc("accept_patient_terms", { p_patient_id: user.id });
  if (error) {
    const t = await getTranslations("patient.actions");
    return { error: t("acceptFailed") };
  }

  if (before && !before.terms_accepted_at) {
    const kine = before.instructors as unknown as { full_name: string | null } | null;
    await alertPatient("inscrit", kine?.full_name ?? null);
  }

  return { error: null, accepted: true };
}

// Ouvrir la page Messages suffit à lire les messages du kiné (audit du
// 2026-10-08) : avant, le badge et l'accusé de lecture côté kiné restaient
// tant que le patient n'avait pas appuyé sur « Marquer comme lu ». Appelée
// par MarkThreadRead à l'ouverture, sans redirection (le paramètre est
// ignoré : un patient ne lit que SES messages).
export async function markMessagesSeenOnOpen(_patientId: string) {
  void _patientId;
  const supabase = await createClient();
  const user = await requireUser(supabase);
  // Mêmes barrières que la page Messages (audit du 2026-11-10, B4).
  if ((await currentPatientAccess()) !== "ok") return;
  await supabase
    .from("patient_messages")
    .update({ read_at: new Date().toISOString() })
    .eq("patient_id", user.id)
    .eq("sender", "instructor")
    .is("read_at", null);
  revalidatePath("/patient", "layout");
}

// Patient sends a message to their own instructor. No rate limiting: patients
// are known to their kiné, this is not an open public inbox.
export async function sendPatientMessage(formData: FormData) {
  const supabase = await createClient();
  const user = await requireUser(supabase);

  // Une action serveur s'appelle sans passer par le layout : CGU, accès payé et
  // consentement santé sont revérifiés ici (audit du 2026-11-10, B4), avec le
  // même calcul que le layout (lib/patient/patientGate.ts). Pas en règle →
  // accueil patient, qui affiche l'étape manquante.
  const access = await currentPatientAccess();
  if (access === "error") {
    redirect(`/patient/messages?error=${encodeURIComponent(friendlyDbError(null, undefined, await getTranslations("dashboard.lib")))}`);
  }
  if (access !== "ok") redirect("/patient");

  const t = await getTranslations("patient.actions");
  const body = String(formData.get("body") ?? "").trim();
  if (!body) {
    redirect(`/patient/messages?error=${encodeURIComponent(t("emptyMessage"))}`);
  }

  const { data: patient } = await supabase
    .from("patients")
    .select("instructor_id, instructors ( status )")
    .eq("id", user.id)
    .maybeSingle();
  if (!patient?.instructor_id) {
    redirect(`/patient/messages?error=${encodeURIComponent(t("kineNotFound"))}`);
  }
  // Kiné suspendu (2026-10-07) : il n'a plus accès à son espace, un message
  // ne serait jamais lu.
  if ((patient!.instructors as unknown as { status: string | null } | null)?.status === "suspended") {
    redirect(`/patient/messages?error=${encodeURIComponent(t("messagingClosed"))}`);
  }

  const { error } = await supabase.from("patient_messages").insert({
    patient_id: user.id,
    instructor_id: patient!.instructor_id,
    sender: "patient",
    body,
  });
  if (error) redirect(`/patient/messages?error=${encodeURIComponent(friendlyDbError(error, undefined, await getTranslations("dashboard.lib")))}`);
  await notifyNewMessage({ patientId: user.id, instructorId: patient!.instructor_id as string, sender: "patient" });

  revalidatePath("/patient");
  revalidatePath("/patient/messages");
  redirect("/patient/messages");
}
