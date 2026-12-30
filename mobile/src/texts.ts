// Textes des écrans natifs, dans la langue du téléphone (le site, lui, suit la
// langue choisie dans le compte).
const ALL = {
  fr: {
    offlineTitle: "Pas de connexion",
    offlineText: "EasyPhysio a besoin d'Internet pour afficher votre programme. Vérifiez votre Wi-Fi ou vos données mobiles.",
    retry: "Réessayer",
  },
  en: {
    offlineTitle: "No connection",
    offlineText: "EasyPhysio needs the internet to show your programme. Check your Wi-Fi or mobile data.",
    retry: "Try again",
  },
  de: {
    offlineTitle: "Keine Verbindung",
    offlineText: "EasyPhysio braucht Internet, um Ihr Programm anzuzeigen. Prüfen Sie Ihr WLAN oder Ihre mobilen Daten.",
    retry: "Erneut versuchen",
  },
  nl: {
    offlineTitle: "Geen verbinding",
    offlineText: "EasyPhysio heeft internet nodig om je programma te tonen. Controleer je wifi of mobiele data.",
    retry: "Opnieuw proberen",
  },
  ja: {
    offlineTitle: "接続できません",
    offlineText: "プログラムを表示するにはインターネット接続が必要です。Wi-Fiまたはモバイルデータ通信をご確認ください。",
    retry: "再試行",
  },
};

function phoneLanguage(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.slice(0, 2);
  } catch {
    return "fr";
  }
}

const lang = phoneLanguage();
export const TEXTS = lang in ALL ? ALL[lang as keyof typeof ALL] : ALL.en;
