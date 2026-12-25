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
// Le conseil « regardez dans les spams » est ajouté là où la langue est traduite.
const official = (pack: unknown, codeHint?: string): Loc => {
  const base = withAppName(usedScreens(pack as Loc));
  if (!codeHint) return base;
  return {
    ...base,
    signUp: { ...base.signUp, emailCode: { ...base.signUp?.emailCode, formSubtitle: codeHint } },
    signIn: { ...base.signIn, emailCode: { ...base.signIn?.emailCode, subtitle: codeHint } },
  };
};
export const easyPhysioOthers = {
  de: official(deDE),
  nl: official(nlNL),
  es: official(esES, "Introduce el código que te hemos enviado por correo. ¿No llega? Mira en «Promociones» o en spam."),
  it: official(itIT, "Inserisci il codice che ti abbiamo inviato via e-mail. Non arriva? Controlla «Promozioni» o lo spam."),
  pt: official(ptPT, "Introduza o código que enviámos por e-mail. Não chegou? Veja em «Promoções» ou no spam."),
  ja: official(jaJP),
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
