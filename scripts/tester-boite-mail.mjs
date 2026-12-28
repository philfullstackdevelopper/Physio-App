// Vérifie la connexion à la boîte mail (SMTP_URL, ou SMTP_PASSWORD seul) et envoie un e-mail d'essai à
// MAIL_TEST_TO s'il est donné. N'affiche jamais le mot de passe.
// Lancé par scripts/regler-boite-mail.mjs.
import nodemailer from "nodemailer";

const transport = nodemailer.createTransport(
  process.env.SMTP_URL || {
    host: "smtp.mail.ovh.net",
    port: 465,
    secure: true,
    auth: { user: "philippe@easy-physio.fr", pass: process.env.SMTP_PASSWORD },
  },
);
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
    const from = "EasyPhysio <philippe@easy-physio.fr>";
    await transport.sendMail({
      from,
      replyTo: "EasyPhysio <contact@easyphysio.fr>",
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
