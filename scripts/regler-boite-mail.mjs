// Sets the EasyPhysio mailbox password on Scalingo (variable SMTP_URL).
// Run by Philippe himself: node scripts/regler-boite-mail.mjs <test address>
// The password is typed hidden, never shown, never saved on this computer.
// 1) tests the login at OVH  2) sends one test e-mail  3) saves on Scalingo and restarts the site.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const tester = fileURLToPath(new URL("./tester-boite-mail.mjs", import.meta.url));

function readHidden(question) {
  return new Promise((resolve) => {
    const input = process.stdin;
    let typed = "";
    process.stdout.write(question);
    input.setRawMode(true);
    input.setEncoding("utf8");
    input.resume();
    const finish = (value) => {
      input.off("data", onData);
      input.setRawMode(false);
      input.pause();
      process.stdout.write("\n");
      resolve(value);
    };
    const onData = (chunk) => {
      const text = chunk.replace(/\x1b\[[0-9;]*[A-Za-z~]/g, ""); // arrow keys, paste marks
      for (const c of text) {
        if (c === "\r" || c === "\n") return finish(typed);
        if (c === "\u0003") return finish("");
        if (c === "\b" || c === "\u007f") typed = [...typed].slice(0, -1).join("");
        else if (c >= " ") typed += c;
      }
    };
    input.on("data", onData);
  });
}

const run = (command, args, options) => spawnSync(command, args, { windowsHide: true, ...options }).status === 0;
const site = ["--region", "osc-fr1", "--app", "easyphysio"];

if (!process.stdin.isTTY) {
  console.log("Run this in a terminal window.");
  process.exit(1);
}
console.log("\nMailbox: philippe@easy-physio.fr (OVH / Zimbra)");
const password = await readHidden("Type the mailbox password, then press Enter (it stays hidden): ");
if (!password) {
  console.log("Nothing typed. Nothing was changed.");
  process.exit(1);
}
// Every character is written as %XX, so any symbol in the password works.
const code = [...Buffer.from(password, "utf8")].map((b) => `%${b.toString(16).padStart(2, "0").toUpperCase()}`).join("");
const url = `smtps://philippe%40easy-physio.fr:${code}@smtp.mail.ovh.net:465`;

console.log("Testing the mailbox...");
const env = { ...process.env, SMTP_URL: url, MAIL_TEST_TO: process.argv[2] ?? "" };
if (!run(process.execPath, [tester], { env, stdio: "inherit" })) {
  console.log("Nothing was saved on Scalingo.");
  process.exit(1);
}
console.log("Saving on Scalingo...");
// Output hidden on purpose: Scalingo repeats the value.
if (!run("scalingo", [...site, "env-set", `SMTP_URL=${url}`], { stdio: "ignore" })) {
  console.log("Scalingo refused the change. Tell Claude.");
  process.exit(1);
}
if (!run("scalingo", [...site, "restart"], { stdio: "ignore" })) {
  console.log("Saved, but the restart failed. Tell Claude.");
  process.exit(1);
}
console.log("DONE: saved on Scalingo, the site is restarting. Tell Claude: done");
