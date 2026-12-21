import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { isAdminEmail } from "@/lib/admin";
import { siteConfig } from "@/lib/site";
import { consentUrl } from "@/lib/googleAgenda";

// « Relier mon Google Agenda » (/admin) : envoie Philippe sur la page de Google.
export async function GET() {
  const user = await requireUser(await createClient());
  if (!isAdminEmail(user.email)) return NextResponse.redirect(`${siteConfig.url}/`);
  const state = randomUUID();
  const url = consentUrl(state);
  if (!url) return NextResponse.redirect(`${siteConfig.url}/admin?agenda=echec#appels`);
  const res = NextResponse.redirect(url);
  // Vérifié au retour : personne d'autre ne peut faire relier son propre agenda.
  res.cookies.set("agenda_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: siteConfig.url.startsWith("https"),
    path: "/admin/google",
    maxAge: 600,
  });
  return res;
}
