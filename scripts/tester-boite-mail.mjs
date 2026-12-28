// Vérifie la connexion à la boîte mail (SMTP_URL) et envoie un e-mail d'essai à
// MAIL_TEST_TO s'il est donné. N'affiche jamais le mot de passe.
// Lancé par scripts/regler-boite-mail.mjs.
import nodemailer from "nodemailer";

const transport = nodemailer.createTransport(process.env.SMTP_URL);
try {
  await transport.verify();
  console.log("Login OK.");
} catch (e) {
  console.log(e.code === "EAUTH" ? "Login refused: wrong password." : `Mailbox not reachable (${e.code ?? "unknown error"}).`);
  process.exit(1);
}
const to = process.env.MAIL_TEST_TO;
if (to) {
  try {
    const from = "EasyPhysio <contact@easyphysio.fr>";
    await transport.sendMail({
      from,
      replyTo: from,
      to,
      subject: "Votre séance vous attend",
      text: "Bonjour,\n\n(Ceci est un essai, envoyé seulement à vous.)\n\nIl vous reste une séance à faire cette semaine sur EasyPhysio.\n\nPour l’ouvrir :\nhttps://easyphysio.fr/patient\n\nL’équipe EasyPhysio\nhttps://easyphysio.fr",
    });
    console.log("Test e-mail sent.");
  } catch (e) {
    console.log(`Login works, but the test e-mail was refused (${e.responseCode ?? e.code ?? "unknown error"}).`);
    process.exit(1);
  }
}
