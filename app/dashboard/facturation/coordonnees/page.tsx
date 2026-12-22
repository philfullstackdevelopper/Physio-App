import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { requireApprovedInstructor } from "@/lib/dashboard/requireApprovedInstructor";
import { cabinetView } from "@/lib/db/cabinets";
import { instructorCountry } from "@/lib/billing/countries";
import CoordonneesView from "./CoordonneesView";

export async function generateMetadata() {
  const t = await getTranslations("dashboard.coordonnees");
  return { title: t("title") };
}

// Coordonnées du cabinet (2026-12-22) : elles figurent sur les notes
// d'honoraires. Plus demandées à l'inscription : « Activer Stripe » y amène
// quand elles manquent (?suite=paiements), donc toujours avant la première
// note. Modifiables ensuite depuis « Mon cabinet ».
export default async function CoordonneesPage({ searchParams }: { searchParams: Promise<{ suite?: string }> }) {
  const { suite } = await searchParams;
  const supabase = await createClient();
  const { user } = await requireApprovedInstructor(supabase);
  const [{ data: me }, team] = await Promise.all([
    supabase.from("instructors").select("country, cabinet_name, cabinet_address, phone, rpps_number, siret").eq("id", user.id).maybeSingle(),
    cabinetView(user.id).catch(() => null),
  ]);
  // Déjà dans un cabinet (invitation d'un collègue) : son nom et son adresse
  // sont proposés ; une demande encore en attente ne prouve rien.
  const cabinet = team?.me.status === "active" ? team.cabinet : null;
  return (
    <CoordonneesView
      toPayments={suite === "paiements"}
      isFrance={instructorCountry((me?.country as string | null) ?? null) === "FR"}
      defaults={{
        name: (me?.cabinet_name as string | null) ?? cabinet?.name ?? "",
        address: (me?.cabinet_address as string | null) ?? cabinet?.address ?? "",
        phone: (me?.phone as string | null) ?? "",
        rpps: (me?.rpps_number as string | null) ?? "",
        siret: (me?.siret as string | null) ?? "",
      }}
    />
  );
}
