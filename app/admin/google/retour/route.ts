import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { isAdminEmail } from "@/lib/admin";
import { siteConfig } from "@/lib/site";
import { finishConnection } from "@/lib/googleAgenda";

// Retour de Google après l'accord de Philippe.
export async function GET(req: NextRequest) {
  const user = await requireUser(await createClient());
  if (!isAdminEmail(user.email)) return NextResponse.redirect(`${siteConfig.url}/`);
  const q = req.nextUrl.searchParams;
  const expected = req.cookies.get("agenda_state")?.value;
  const code = q.get("code");
  let ok = false;
  if (expected && q.get("state") === expected && code) {
    try {
      ok = await finishConnection(code);
    } catch (e) {
      console.error("[agenda] connexion refusée", e);
    }
  }
  const res = NextResponse.redirect(`${siteConfig.url}/admin?agenda=${ok ? "ok" : "echec"}#appels`);
  res.cookies.set("agenda_state", "", { path: "/admin/google", maxAge: 0 });
  return res;
}
