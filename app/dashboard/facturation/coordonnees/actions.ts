"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { requireApprovedInstructor } from "@/lib/dashboard/requireApprovedInstructor";
import { rppsInUse, setInstructorRppsVerified } from "@/lib/db/admin";
import { verifyRpps } from "@/lib/instructor/rppsVerification";
import { lookupRpps, type RppsMatch } from "@/lib/instructor/rppsLookup";
import { instructorCountry } from "@/lib/billing/countries";
import { createRateLimiter } from "@/lib/rateLimit";
import { startConnectOnboarding } from "@/app/dashboard/connect/actions";

// « Retrouver mon cabinet » : lit l'Annuaire Santé (public) pour pré-remplir
// le formulaire, rien n'est enregistré. Frein par kiné pour notre quota.
const rppsLimiter = createRateLimiter({ limit: 10, windowMs: 10 * 60 * 1000 });

export async function findMyCabinetByRpps(rppsNumber: string): Promise<RppsMatch | null> {
  const { user } = await requireApprovedInstructor(await createClient());
  const rpps = String(rppsNumber ?? "").replace(/\s+/g, "");
  if (!/^\d{9,11}$/.test(rpps) || !rppsLimiter.allow(user.id)) return null;
  return lookupRpps(rpps);
}

/** Écrit SA fiche avec SA session (règle instructors_update_own). */
export async function saveCoordonnees(formData: FormData): Promise<{ error: string }> {
  const supabase = await createClient();
  const { user } = await requireApprovedInstructor(supabase);
  const t = await getTranslations("dashboard.coordonnees");
  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const address = String(formData.get("address") ?? "").trim().slice(0, 300);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 40);
  if (!name || !address) return { error: t("errorRequired") };

  const { data: row, error: readError } = await supabase.from("instructors").select("full_name, country, rpps_number").eq("id", user.id).maybeSingle();
  if (readError || !row) return { error: t("errorSave") };

  // RPPS et SIRET : France seulement, facultatifs, chiffres vérifiés.
  const isFrance = instructorCountry((row.country as string | null) ?? null) === "FR";
  const rpps = isFrance ? String(formData.get("rpps") ?? "").replace(/\s+/g, "") : "";
  const siret = isFrance ? String(formData.get("siret") ?? "").replace(/\s+/g, "") : "";
  if (rpps && !/^\d{9,11}$/.test(rpps)) return { error: t("errorRpps") };
  if (siret && !/^\d{14}$/.test(siret)) return { error: t("errorSiret") };

  const { error } = await supabase
    .from("instructors")
    .update({ cabinet_name: name, cabinet_address: address, phone: phone || null, ...(isFrance && { rpps_number: rpps || null, siret: siret || null }) })
    .eq("id", user.id);
  if (error) {
    console.error("saveCoordonnees", error);
    return { error: t("errorSave") };
  }

  // Pastille « RPPS vérifié » : la base l'efface seule quand le numéro change
  // (migration 0063) ; le serveur la remet si l'Annuaire Santé confirme.
  if (rpps && rpps !== row.rpps_number) {
    try {
      const check = await verifyRpps(rpps, (row.full_name as string | null) ?? "");
      if (check.status === "verified" && !(await rppsInUse(rpps, user.id))) await setInstructorRppsVerified(user.id, check.verifiedAt);
    } catch (e) {
      console.error("saveCoordonnees : RPPS non vérifié", e);
    }
  }

  revalidatePath("/dashboard", "layout");
  // Venu de « Activer Stripe » : on continue directement vers Stripe.
  if (formData.get("suite") === "paiements") await startConnectOnboarding();
  redirect("/dashboard/cabinet");
}
