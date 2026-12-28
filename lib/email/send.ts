// =============================================================================
// Envoi d'e-mails par la boîte d'EasyPhysio (2026-11-19).
//
// Pourquoi : l'e-mail d'invitation envoyé par Clerk (gros bouton, logo, texte
// anglais, envoi de masse) tombe dans l'onglet « Promotions » de Gmail. Un
// e-mail simple, en texte, envoyé depuis une vraie boîte (contact@easyphysio.fr
// chez OVH) arrive bien plus souvent dans la boîte principale.
//
// Réglage : variable Scalingo SMTP_URL, par exemple
//   smtps://contact%40easyphysio.fr:MOT_DE_PASSE@ssl0.ovh.net:465
// (le « @ » de l'adresse s'écrit %40). Philippe la règle lui-même : le mot de
// passe ne passe jamais par le code ni par Claude. Expéditeur affiché :
// EMAIL_FROM (par défaut « EasyPhysio <contact@easyphysio.fr> »).
//
// Plus simple : SMTP_PASSWORD seul (le mot de passe tel quel, sans codage) ; la
// boîte est alors contact@easyphysio.fr chez OVH. SMTP_URL passe avant.
//
// Sans SMTP_URL ni SMTP_PASSWORD : emailSendingConfigured() est faux et l'appelant garde
// l'ancien comportement (e-mail de Clerk). SERVEUR UNIQUEMENT.
// =============================================================================
import "server-only";
import nodemailer from "nodemailer";

export function emailSendingConfigured(): boolean {
  return !!(process.env.SMTP_URL || process.env.SMTP_PASSWORD);
}

let transport: nodemailer.Transporter | null = null;
function getTransport(): nodemailer.Transporter {
  transport ??= process.env.SMTP_URL
    ? nodemailer.createTransport(process.env.SMTP_URL)
    : nodemailer.createTransport({
        host: "ssl0.ovh.net",
        port: 465,
        secure: true,
        auth: { user: "contact@easyphysio.fr", pass: process.env.SMTP_PASSWORD },
      });
  return transport;
}

/** Envoie un e-mail en texte simple (`ics` : rendez-vous joint ; `copy` : copie dans notre boîte ; `unsubscribeUrl` : bouton « Se désabonner » des messageries). Renvoie false en cas d'échec (détail dans les journaux). */
export async function sendPlainEmail(p: { to: string; subject: string; text: string; ics?: string; copy?: boolean; unsubscribeUrl?: string }): Promise<boolean> {
  if (!emailSendingConfigured()) return false;
  try {
    const from = process.env.EMAIL_FROM || "EasyPhysio <contact@easyphysio.fr>";
    await getTransport().sendMail({
      from,
      replyTo: from,
      to: p.to,
      bcc: p.copy ? from : undefined,
      subject: p.subject,
      text: p.text,
      headers: p.unsubscribeUrl
        ? { "List-Unsubscribe": `<${p.unsubscribeUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" }
        : undefined,
      attachments: p.ics
        ? [{ filename: "easyphysio.ics", content: p.ics, contentType: "text/calendar; charset=utf-8" }]
        : undefined,
    });
    return true;
  } catch (e) {
    console.error("sendPlainEmail: envoi impossible", e instanceof Error ? e.message : e);
    return false;
  }
}
