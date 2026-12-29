import { NextResponse } from "next/server";
import { setRemindersStopped } from "@/lib/patient/reminderStop";

// Bouton « Se désabonner » affiché par Gmail, Apple Mail… (en-têtes
// List-Unsubscribe, RFC 8058) : la messagerie envoie un POST, sans page ni
// connexion. Le code signé du lien désigne le patient. Un simple GET (les
// antivirus ouvrent les liens tout seuls) ne coupe rien : il mène à la page.
type Ctx = { params: Promise<{ code: string }> };

export async function POST(_req: Request, { params }: Ctx) {
  const { code } = await params;
  try {
    const ok = await setRemindersStopped(code, true);
    return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
  } catch (e) {
    console.error("arrêt des rappels impossible", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function GET(_req: Request, { params }: Ctx) {
  const { code } = await params;
  // Adresse relative : derrière Scalingo, req.url porte l'hôte interne.
  return new Response(null, { status: 303, headers: { Location: `/rappels/${encodeURIComponent(code)}` } });
}
