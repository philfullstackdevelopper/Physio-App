import { createClient } from "@/lib/supabase/server";
import KineInfosView from "@/components/KineInfosView";
import AccountDeletionCard from "@/components/AccountDeletionCard";
import { requireApprovedInstructor } from "@/lib/dashboard/requireApprovedInstructor";
import { cabinetView } from "@/lib/db/cabinets";
import { canOfferApp } from "@/lib/app/nativeAppServer";
import KineNameForm from "@/components/KineNameForm";
import { cancelAccountDeletionAction, requestAccountDeletionAction, updateInstructorNameAction } from "./actions";

// Onglet « Mes informations » (téléphone) — voir components/KineInfosView.tsx.
// En bas, « Supprimer mon compte » (Apple, règle 5.1.1(v), migration 0083).
export default async function InformationsPage() {
  const supabase = await createClient();
  const { instructor, user } = await requireApprovedInstructor(supabase);
  // Table absente tant que la migration 0083 n'est pas appliquée : pas de demande.
  const [{ data: request }, team] = await Promise.all([
    supabase.from("account_deletion_requests").select("requested_at").eq("instructor_id", user.id).maybeSingle(),
    // Lecture impossible : la case garde son texte habituel (undefined).
    cabinetView(user.id).catch(() => undefined),
  ]);
  const cabinet = team && {
    name: team.cabinet.name,
    pending: team.me.status === "pending",
    requests: team.me.status === "active" ? team.members.filter((m) => m.status === "pending").length : 0,
  };
  const offerApp = await canOfferApp();
  return (
    <KineInfosView
      offerApp={offerApp}
      instructorName={(instructor?.full_name as string | null) ?? null}
      cabinet={cabinet}
      nameEditor={<KineNameForm fullName={(instructor?.full_name as string | null) ?? null} action={updateInstructorNameAction} />}
      footer={
        <AccountDeletionCard
          requestedAt={(request?.requested_at as string | null) ?? null}
          requestAction={requestAccountDeletionAction}
          cancelAction={cancelAccountDeletionAction}
        />
      }
    />
  );
}
