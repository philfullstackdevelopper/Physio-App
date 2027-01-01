// Textes français des écrans Clerk (connexion, inscription), Philippe
// 2026-11-04 : l'inscription affichait « pour continuer vers My
// Application » (nom d'application jamais renseigné dans le Clerk de
// production) et un « Create a password » en anglais.
// On part de la traduction officielle frFR, on y remplace partout le nom
// d'application par « EasyPhysio », et on complète ce qui manque.
import { csCZ, deDE, elGR, enGB, esES, frFR, huHU, idID, itIT, jaJP, koKR, nlNL, plPL, ptPT, roRO, thTH, trTR, viVN, zhTW } from "@clerk/localizations";

type Loc = typeof frFR;

function withAppName<T>(value: T): T {
  if (typeof value === "string") return value.replaceAll("{{applicationName}}", "EasyPhysio") as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withAppName(v)])) as T;
  }
  return value;
}

// Écran « code de vérification » : le code tombe souvent dans « Promotions »
// ou les spams (Philippe, 2026-11-19) — on le dit là où on l'attend.
const FR_CODE_HINT = "Entrez le code reçu par e-mail. Pas reçu ? Regardez dans « Promotions » ou les spams.";
const EN_CODE_HINT = "Enter the code we emailed you. Nothing? Check the Promotions tab or spam.";

// Écrans de Clerk que l'appli n'affiche jamais (profil, organisations,
// facturation, clés d'API…) : leurs textes partaient dans le HTML de chaque
// page, la moitié du pack (vitesse, 2026-12-14). Si l'un de ces écrans est
// ajouté un jour, le retirer d'ici, sinon il s'affichera en anglais.
const UNUSED = [
  "apiKeys",
  "billing",
  "configureSSO",
  "createOrganization",
  "organizationList",
  "organizationProfile",
  "organizationSwitcher",
  "reverification",
  "taskChooseOrganization",
  "userProfile",
  "waitlist",
];

function usedScreens(pack: Loc): Loc {
  return Object.fromEntries(Object.entries(pack).filter(([key]) => !UNUSED.includes(key))) as Loc;
}

const fr = withAppName(usedScreens(frFR));
export const easyPhysioFR: Loc = {
  ...fr,
  formFieldInputPlaceholder__signUpPassword: "Créez un mot de passe",
  signUp: { ...fr.signUp, emailCode: { ...fr.signUp?.emailCode, formSubtitle: FR_CODE_HINT } },
  signIn: { ...fr.signIn, emailCode: { ...fr.signIn?.emailCode, subtitle: FR_CODE_HINT } },
};

// Même chose en anglais (interface en anglais, 2026-11-06) : pack officiel
// enGB, nom d'application remplacé par « EasyPhysio », et le même complément.
const en = withAppName(usedScreens(enGB));
export const easyPhysioEN: typeof enGB = {
  ...en,
  formFieldInputPlaceholder__signUpPassword: "Create a password",
  signUp: { ...en.signUp, emailCode: { ...en.signUp?.emailCode, formSubtitle: EN_CODE_HINT } },
  signIn: { ...en.signIn, emailCode: { ...en.signIn?.emailCode, subtitle: EN_CODE_HINT } },
};

// Autres langues (2026-12-25) : pack officiel de Clerk, avec « EasyPhysio ».
// Le conseil « regardez dans les spams » est à ajouter avec la traduction.
const official = (pack: unknown): Loc => withAppName(usedScreens(pack as Loc));

// Japonais : le pack officiel, avec le même complément qu'en français et en anglais.
const JA_CODE_HINT = "メールで届いたコードを入力してください。届かない場合は「プロモーション」タブや迷惑メールをご確認ください。";
const ja = official(jaJP);
const easyPhysioJA: Loc = {
  ...ja,
  formFieldInputPlaceholder__signUpPassword: "パスワードを作成",
  signUp: { ...ja.signUp, emailCode: { ...ja.signUp?.emailCode, formSubtitle: JA_CODE_HINT } },
  signIn: { ...ja.signIn, emailCode: { ...ja.signIn?.emailCode, subtitle: JA_CODE_HINT } },
};
// Néerlandais : les mêmes compléments qu'en français et en anglais.
const nl = official(nlNL);
const NL_CODE_HINT = "Voer de code uit je e-mail in. Niets ontvangen? Kijk in Reclame of spam.";
const DE_CODE_HINT = "Geben Sie den Code aus unserer E-Mail ein. Nichts erhalten? Sehen Sie unter \u201eWerbung\u201c oder im Spam-Ordner nach.";
const de = official(deDE);

// Ajoute le conseil « regardez dans les spams » à un pack officiel.
const withCodeHint = (pack: Loc, hint: string): Loc => ({
  ...pack,
  signUp: { ...pack.signUp, emailCode: { ...pack.signUp?.emailCode, formSubtitle: hint } },
  signIn: { ...pack.signIn, emailCode: { ...pack.signIn?.emailCode, subtitle: hint } },
});
export const easyPhysioOthers = {
  de: {
    ...de,
    formFieldInputPlaceholder__signUpPassword: "Passwort erstellen",
    signUp: { ...de.signUp, emailCode: { ...de.signUp?.emailCode, formSubtitle: DE_CODE_HINT } },
    signIn: { ...de.signIn, emailCode: { ...de.signIn?.emailCode, subtitle: DE_CODE_HINT } },
  },
  nl: {
    ...nl,
    formFieldInputPlaceholder__signUpPassword: "Maak een wachtwoord aan",
    signUp: { ...nl.signUp, emailCode: { ...nl.signUp?.emailCode, formSubtitle: NL_CODE_HINT } },
    signIn: { ...nl.signIn, emailCode: { ...nl.signIn?.emailCode, subtitle: NL_CODE_HINT } },
  },
  es: withCodeHint(official(esES), "Introduce el código que te hemos enviado por correo. ¿No llega? Mira en «Promociones» o en spam."),
  it: withCodeHint(official(itIT), "Inserisci il codice che ti abbiamo inviato via e-mail. Non arriva? Controlla «Promozioni» o lo spam."),
  pt: withCodeHint(official(ptPT), "Introduza o código que enviámos por e-mail. Não chegou? Veja em «Promoções» ou no spam."),
  ja: easyPhysioJA,
  ko: official(koKR),
  zh: official(zhTW),
  th: official(thTH),
  vi: official(viVN),
  id: official(idID),
  pl: official(plPL),
  cs: official(csCZ),
  hu: official(huHU),
  ro: official(roRO),
  el: official(elGR),
  tr: official(trTR),
};
