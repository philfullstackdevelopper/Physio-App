import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { canInvitePatients } from "@/lib/launch";
import { isPickableSeance } from "@/lib/exercise/filmedExercises";
import { STAGE_ORDER } from "@/lib/exercise/levelStep";
import { PHASE_NUMBER, isStage } from "@/lib/exercise/phasePlan";
import { cookies } from "next/headers";
import { INVITE_DRAFT_COOKIE } from "./draft";
import { addPatient } from "../actions";
import JoinQrCard from "@/components/JoinQrCard";
import NewPatientView from "@/components/NewPatientView";
import { firstMonthFreeLabel, firstMonthFreeActive, moneyLabel, pricingForCountry, withKinePrice } from "@/lib/billing/patientPlans";
import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { kinePayoutsAvailable } from "@/lib/billing/countries";

export default async function NewPatientPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  let draft: string[] = [];
  if (error) {
    try {
      const v: unknown = JSON.parse((await cookies()).get(INVITE_DRAFT_COOKIE)?.value ?? "[]");
      if (Array.isArray(v)) draft = v.map(String);
    } catch {
      // Cookie illisible : formulaire vide.
    }
  }
  // Avant le lancement, les invitations sont fermées (lib/launch.ts) : le
  // formulaire reste visible, pour montrer comment ça marchera, mais éteint.
  const supabase = await createClient();
  const user = await requireUser(supabase);
  const open = canInvitePatients(user.email);
  const t = await getTranslations("dashboard.newPatient");

  // « Première séance (facultatif) » : les séances de la plateforme et du
  // kiné (jamais les copies d'un patient), par pathologie puis par phase.
  // En même temps : ses paiements Stripe sont-ils actifs ? (rappel non
  // bloquant dans la page, audit du 2026-11-08).
  const [{ data: rows }, { data: connect }, { data: me }, { count: patients }] = await Promise.all([
    supabase
      .from("workouts")
      .select("id, name, stage, created_by, conditions(name), workout_exercises(exercises(name))")
      .is("patient_id", null)
      .or(`created_by.is.null,created_by.eq.${user.id}`),
    supabase.from("instructor_connect_accounts").select("status").eq("instructor_id", user.id).maybeSingle(),
    supabase.from("instructors").select("country, review_price_cents").eq("id", user.id).maybeSingle(),
    supabase.from("patients").select("id", { count: "exact", head: true }).eq("instructor_id", user.id),
  ]);
  const rank = (s: string | null) => (isStage(s) ? STAGE_ORDER.indexOf(s) : 99);
  const groups = new Map<string, { id: string; label: string; rank: number }[]>();
  for (const w of rows ?? []) {
    if (!isPickableSeance(w as Parameters<typeof isPickableSeance>[0])) continue;
    const condition = (w.conditions as unknown as { name: string } | null)?.name ?? t("otherSessions");
    const stage = w.stage as string | null;
    const label = isStage(stage) ? t("phaseSession", { n: PHASE_NUMBER[stage], name: w.name as string }) : (w.name as string);
    groups.set(condition, [...(groups.get(condition) ?? []), { id: w.id as string, label, rank: rank(stage) }]);
  }
  const seanceGroups = [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "fr"))
    .map(([condition, list]) => ({
      condition,
      seances: list.sort((a, b) => a.rank - b.rank || a.label.localeCompare(b.label, "fr")).map(({ id, label }) => ({ id, label })),
    }));

  const connectMissing = connect?.status !== "active";
  const locale = (await getLocale()) as Locale;
  const country = (me?.country as string | null) ?? null;
  const base = pricingForCountry(country);
  const pricing = base ? withKinePrice(base, (me?.review_price_cents as number | null) ?? null) : undefined;
  // Tout premier patient : le déroulé, et son prix à vérifier avant d'inviter
  // (une hausse demande ensuite l'accord de chaque patient). Programme offert
  // ou pays sans versement Stripe : pas de prix à rappeler.
  const tf = await getTranslations("billing.format");
  const price =
    pricing && pricing.kineFollowUp > 0 && kinePayoutsAvailable(country)
      ? moneyLabel(pricing.kineFollowUp, pricing.currency, locale, (amount) => tf("eur", { amount }))
      : null;

  return (
    <NewPatientView
      connectMissing={connectMissing}
      offerEnd={firstMonthFreeActive() ? firstMonthFreeLabel(locale) : null}
      first={patients === 0 ? { price } : null}
      pricing={pricing}
      open={open}
      error={error}
      draft={draft}
      addPatientAction={addPatient}
      seanceGroups={seanceGroups}
      qr={<JoinQrCard instructorId={user.id} open={open} />}
    />
  );
}
