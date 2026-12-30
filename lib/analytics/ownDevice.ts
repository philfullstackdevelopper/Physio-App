// =============================================================================
// Appareils jamais comptés dans la mesure d'audience (Philippe, 2026-12-30 :
// 19 des 21 « visites » du tableau de bord ce jour-là venaient de son PC).
//
// - Appareil de l'administrateur : marqué tout seul dès qu'il est connecté
//   (components/MarkOwnDevice.tsx), ou à la main en ouvrant une page du site
//   avec « ?mesure=non » (« ?mesure=oui » pour annuler).
// - Navigateurs de test : pilotés par un programme, ou celui de Claude.
//
// La marque reste sur l'appareil (localStorage) et n'est posée que dans ces
// cas : rien n'est jamais stocké chez un visiteur ordinaire (promis dans la
// politique de confidentialité).
// =============================================================================

const KEY = "ep-hors-mesure";

export function isTestBrowser(userAgent: string, webdriver: boolean | undefined): boolean {
  return webdriver === true || /\bClaude\/|HeadlessChrome/.test(userAgent);
}

/** Choix demandé dans l'adresse : true = ne plus compter, false = recompter. */
export function requestedChoice(search: string): boolean | null {
  const v = new URLSearchParams(search).get("mesure");
  return v === "non" ? true : v === "oui" ? false : null;
}

export function setOwnDevice(own: boolean) {
  try {
    if (own) window.localStorage.setItem(KEY, "1");
    else window.localStorage.removeItem(KEY);
  } catch {
    // Stockage bloqué (navigation privée) : l'appareil reste compté.
  }
}

/** Vrai si rien ne doit être mesuré sur cet appareil. */
export function isExcludedDevice(): boolean {
  if (isTestBrowser(navigator.userAgent, navigator.webdriver)) return true;
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}
