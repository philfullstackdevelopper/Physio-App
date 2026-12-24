import "server-only";
import { after } from "next/server";
import { getTranslations } from "next-intl/server";
import type { createClient } from "@/lib/supabase/server";
import { getPool } from "@/lib/db/pool";
import { getLocaleByAppId } from "@/lib/db/locale";
import { emailSendingConfigured, sendPlainEmail } from "@/lib/email/send";
import { requestOrigin } from "@/lib/requestOrigin";

/** Séance attribuée ou ajustée : prévient le patient par e-mail, au plus une
 *  fois par jour (migration 0105). Texte volontairement neutre — ni séance, ni
 *  exercice, ni pathologie : un e-mail sort de l'hébergement HDS.
 *
 *  Renvoie true si un e-mail part (envoi après la réponse, la page n'attend
 *  pas). Ne lève jamais d'erreur : la séance, elle, est déjà enregistrée.
 *  Rien ne part si le patient n'a pas encore activé son compte (il a déjà son
 *  e-mail d'invitation) ou si c'est un patient de test. */
export async function emailPatientAboutSeance(params: {
  supabase: Awaited<ReturnType<typeof createClient>>;
  patientId: string;
  instructorId: string;
}): Promise<boolean> {
  const { supabase, patientId, instructorId } = params;
  try {
    if (!emailSendingConfigured()) return false;
    const { data: patient } = await supabase
      .from("patients")
      .select("email, full_name, terms_accepted_at")
      .eq("id", patientId)
      .eq("instructor_id", instructorId)
      .maybeSingle();
    if (!patient?.email || !patient.terms_accepted_at) return false;

    const url = `${await requestOrigin()}/patient`;
    const locale = await getLocaleByAppId(patientId);
    const t = await getTranslations({ locale, namespace: "dashboard.seanceNotice" });
    const firstName = ((patient.full_name as string | null) ?? "").trim().split(/\s+/)[0] ?? "";
    const mail = {
      to: patient.email as string,
      subject: t("subject"),
      text: t("body", { greeting: firstName ? t("helloName", { name: firstName }) : t("hello"), url }),
    };

    const { rows } = await getPool().query<{ ok: boolean }>("select internal.claim_patient_seance_email($1) as ok", [patientId]);
    if (!rows[0]?.ok) return false;

    after(async () => {
      if (await sendPlainEmail(mail)) return;
      await getPool()
        .query("select internal.release_patient_seance_email($1)", [patientId])
        .catch((e) => console.error("[séance] e-mail non parti, et non libéré :", e));
    });
    return true;
  } catch (e) {
    console.error("[séance] e-mail au patient impossible :", e);
    return false;
  }
}
