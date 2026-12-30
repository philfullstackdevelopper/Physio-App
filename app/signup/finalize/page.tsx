import ClientRedirect from "@/app/apres-connexion/ClientRedirect";
import { cookies } from "next/headers";
import { clerkClient, currentUser } from "@clerk/nextjs/server";
import { resolveAppUserId } from "@/lib/auth/user-map";
import { createClient } from "@/lib/supabase/server";
import { rppsInUse, setInstructorStatus, setInstructorRppsVerified } from "@/lib/db/admin";
import { verifyRpps } from "@/lib/instructor/rppsVerification";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { createCabinet, joinCabinetByInvite, requestJoinCabinet } from "@/lib/db/cabinets";
import { splitPostalCity } from "@/lib/cabinet/address";
import { parsePendingCabinet, pendingFullName, type PendingCabinet } from "@/lib/cabinet/pendingCabinet";
import { professionalIdAutoApproves } from "@/lib/instructor/professionalId";
import { instructorCountry } from "@/lib/billing/countries";

/** France (comme avant) ou numéro étranger au format vérifié, sans revue admin imposée. */
function autoApprovable(c: PendingCabinet): boolean {
  return professionalIdAutoApproves(c.country, c.professionalId);
}
import { trackServer } from "@/lib/analytics/serverTrack";
import { parseSignupSource } from "@/lib/analytics/signupSource";
import { alertKineSignup } from "@/lib/alerts/discord";

const PENDING_CABINET_COOKIE = "pending_cabinet";

function readPendingCabinet(raw: string | undefined): PendingCabinet | null {
  if (!raw) return null;
  try {
    return parsePendingCabinet(JSON.parse(decodeURIComponent(raw)));
  } catch {
    return null;
  }
}

// Cabinet choisi à l'inscription (migration 0085) : rejoindre (demande en
// attente, validée par un collègue) ou créer (le kiné en devient fondateur).
// Jamais bloquant : en cas d'échec, le kiné le refait depuis « Mon cabinet ».
async function applyCabinetChoice(appId: string, c: PendingCabinet): Promise<void> {
  try {
    if (c.mode === "join" && c.inviteToken) {
      // Lien d'invitation d'un collègue (0091) : membre actif tout de suite.
      // Code changé entre-temps : simple demande, validée par un collègue.
      try {
        await joinCabinetByInvite(appId, c.inviteToken);
      } catch (e) {
        console.error("finalize : lien d'invitation refusé, demande normale", e);
        if (c.cabinetId) await requestJoinCabinet(appId, c.cabinetId);
      }
    } else if (c.mode === "join" && c.cabinetId) {
      await requestJoinCabinet(appId, c.cabinetId);
    } else {
      await createCabinet(appId, { name: c.cabinetName, address: c.cabinetAddress, ...splitPostalCity(c.cabinetAddress) });
    }
  } catch (e) {
    console.error("finalize : cabinet non enregistré", e);
  }
}

/** Jamais bloquant : au pire, la catégorie reste sur le compte Clerk. */
async function forgetProvenance(clerkId: string): Promise<void> {
  try {
    await (await clerkClient()).users.updateUserMetadata(clerkId, { unsafeMetadata: { provenance: null } });
  } catch (e) {
    console.error("finalize : provenance non effacée", e);
  }
}

// Page technique : rien à référencer dans les moteurs de recherche.
export const metadata = { robots: { index: false, follow: false } };

// Landing page right after a new instructor finishes Clerk's sign-up flow.
// Clerk created the identity; this page records the instructor profile row the
// app needs (same job the old signup() server action did inline), with
// status "pending" so the manual approval gate still applies.
//
// The instructors_insert_self RLS policy allows this insert as soon as
// resolveAppUserId() below has created the app_users mapping row for this
// Clerk identity — its WITH CHECK only requires id = current_app_user_id(),
// nothing about the row not existing yet. The one thing that policy does
// NOT restrict is which `status` value gets inserted, so `status` is always
// inserted as "pending" here and escalated to "approved" separately, through
// the privileged setInstructorStatus() write (same reasoning as
// app/signup/onboarding/actions.ts): inserting "approved" directly through
// this session would let anyone self-approve by calling PostgREST directly.
// Clerk arrive ici juste après la création du compte. Plus de redirect()
// serveur comme réponse à cette navigation (écran blanc possible, même cause
// que /apres-connexion) : on calcule la destination, puis la page fait un vrai
// chargement vers elle (ClientRedirect). Philippe, 2026-11-04.
export default async function SignupFinalizePage() {
  const to = await destination();
  // Le cookie du cabinet a servi : on l'efface (sinon une 2e inscription dans
  // le même navigateur, dans les 15 min, le réutiliserait).
  return <ClientRedirect signup to={to} clearCookies={[PENDING_CABINET_COOKIE]} />;
}

async function destination(): Promise<string> {
  // currentUser() can throw (Clerk dev-instance rate limit, a 429) rather
  // than just resolve to null — same failure mode fixed in
  // lib/supabase/require-user.ts, Philippe, 2026-09-10. Right after a fresh
  // Clerk sign-up is exactly when this page runs, so it can't skip the
  // guard.
  let user;
  try {
    user = await currentUser();
  } catch {
    return ("/connection-error?next=/signup/finalize");
  }
  if (!user) return ("/login");

  const email = user.primaryEmailAddress?.emailAddress ?? "";
  if (!email) return ("/login");

  const appId = await resolveAppUserId(user.id, email, user.primaryEmailAddress?.verification?.status === "verified");
  const supabase = await createClient();

  // Depuis le 2026-12-22, le compte est créé d'abord : la fiche naît avec le
  // nom de Google (ou le début de l'e-mail), puis app/signup/onboarding
  // demande prénom, nom et pays. Le cookie « pending_cabinet » de l'ancien
  // formulaire est encore lu pour qui s'inscrivait pendant la mise en ligne.
  const pendingCabinet = readPendingCabinet((await cookies()).get(PENDING_CABINET_COOKIE)?.value);

  const { data: existing } = await supabase
    .from("instructors")
    .select("status, cabinet_name, country")
    .eq("id", appId)
    .maybeSingle();

  // Un patient connecté qui atterrit ici (lien d'inscription kiné ouvert par
  // erreur) ne doit pas devenir en plus un « kiné en attente » : sinon chaque
  // connexion l'enverrait sur l'écran d'attente du dashboard au lieu de son
  // appli patient (audit du 2026-10-07).
  if (!existing) {
    const { data: asPatient } = await supabase.from("patients").select("id").eq("id", appId).maybeSingle();
    if (asPatient) return ("/patient");
  }

  // Avant le lancement (lib/launchFlags.ts) : aucune NOUVELLE fiche kiné, même
  // si une identité de connexion a été créée par un autre chemin (bouton
  // Google de la page de connexion, ancien lien…). La personne arrive sur
  // l'écran « les inscriptions ouvriront au lancement ».
  if (!existing && !SIGNUPS_OPEN) return ("/signup");

  if (!existing) {
    // Nom saisi au premier écran (2026-11-16), sinon celui de Google, sinon
    // le début de l'e-mail (corrigeable dans « Mes informations »).
    const fullName =
      pendingFullName(pendingCabinet) ||
      [user.firstName, user.lastName].filter(Boolean).join(" ").trim() ||
      email.split("@")[0];

    // Inscription libre (Philippe, 2026-11-02 ; EasyPhysio est gratuit pour le kiné depuis le 2026-11-04 : on ne
    // vérifie plus son inscription à l'Ordre). Le RPPS, facultatif, ne sert
    // plus qu'à la pastille « RPPS vérifié » — jamais à bloquer. Un numéro
    // déjà porté par un autre compte n'a simplement pas la pastille.
    const rpps = pendingCabinet?.rppsNumber || null;
    const verification = rpps ? await verifyRpps(rpps, fullName) : null;
    const rppsVerified = !!rpps && verification?.status === "verified" && !(await rppsInUse(rpps, appId));

    const { error } = await supabase.from("instructors").insert({
      id: appId,
      full_name: fullName,
      email,
      status: "pending",
      ...(pendingCabinet && {
        cabinet_name: pendingCabinet.cabinetName,
        cabinet_address: pendingCabinet.cabinetAddress,
        phone: pendingCabinet.phone,
        rpps_number: pendingCabinet.rppsNumber,
        siret: pendingCabinet.siret,
        // Pays d'exercice et numéro hors France (migration 0101).
        country: pendingCabinet.country,
        professional_id: pendingCabinet.professionalId,
      }),
    });

    if (error) {
      // Revenir ICI (pas sur /dashboard : sans fiche kiné, /dashboard renvoie
      // vers l'espace patient et le kiné restait coincé, audit 2026-11-08).
      return (`/connection-error?next=${encodeURIComponent("/signup/finalize")}`);
    }

    // Origine de l'inscription : comptée sans nom, puis effacée du compte Clerk.
    const provenance = parseSignupSource(user.unsafeMetadata?.provenance);
    await Promise.all([
      trackServer("kine_compte_cree", {
        cabinet_saisi: !!pendingCabinet,
        mode_cabinet: pendingCabinet?.mode ?? "aucun",
        ...(provenance ?? { source: "inconnue" }),
      }),
      user.unsafeMetadata?.provenance !== undefined && forgetProvenance(user.id),
    ]);
    if (!pendingCabinet) await alertKineSignup("compte_cree", { name: fullName });
    // Badge « RPPS vérifié » : écrit par le serveur (migration 0063).
    if (rppsVerified && verification?.status === "verified") await setInstructorRppsVerified(appId, verification.verifiedAt);
    // Numéro refusé (cas qui ne devrait plus arriver : le cookie l'a déjà
    // vérifié) : cabinet enregistré, /dashboard valide le compte à la visite.
    // Depuis le 2026-12-08, tous les pays ouverts sont validés d'office
    // (lib/instructor/professionalId.ts).
    if (pendingCabinet && !autoApprovable(pendingCabinet)) {
      await applyCabinetChoice(appId, pendingCabinet);
      await alertKineSignup("compte_cree", { name: fullName });
      return "/dashboard";
    }
    // Validé d'office dès que le cabinet est renseigné → directement dans
    // l'appli. Cabinet manquant (cookie perdu) → on le demande d'abord.
    if (pendingCabinet) {
      try {
        await setInstructorStatus(appId, "approved");
      } catch (e) {
        // Rattrapé à la prochaine visite de /dashboard (fiche avec cabinet).
        console.error("finalize : validation différée", e);
      }
      await applyCabinetChoice(appId, pendingCabinet);
      await trackServer("kine_inscription_terminee", { etape: "directe" });
      await alertKineSignup("directe", { name: fullName, cabinetAddress: pendingCabinet.cabinetAddress });
      return ("/dashboard");
    }
    return ("/signup/onboarding");
  }

  // Already had a profile (re-run, or previously approved account re-signing up).
  // Validé, refusé ou suspendu : /dashboard affiche l'espace ou le bon message.
  if ((existing.status ?? "approved") !== "pending") return ("/dashboard");
  // Resté « en attente » d'avant l'inscription libre, cabinet renseigné : validé
  // — sauf un kiné hors France dont le numéro attend la revue de l'admin.
  if (existing.cabinet_name && instructorCountry(existing.country as string | null) === "FR") {
    try {
      await setInstructorStatus(appId, "approved");
    } catch (e) {
      console.error("finalize : validation différée", e);
    }
    return ("/dashboard");
  }
  return ("/signup/onboarding");
}
