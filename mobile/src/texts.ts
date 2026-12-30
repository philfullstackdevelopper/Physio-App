// Textes des écrans natifs, dans la langue du téléphone (le site, lui, suit la
// langue choisie dans le compte).
const ALL = {
  fr: {
    offlineTitle: "Pas de connexion",
    offlineText: "EasyPhysio a besoin d'Internet pour afficher votre programme. Vérifiez votre Wi-Fi ou vos données mobiles.",
    retry: "Réessayer",
    lockTitle: "EasyPhysio est verrouillé",
    lockText: "Vos données de santé sont protégées. Déverrouillez avec Face ID, votre empreinte ou le code du téléphone.",
    unlock: "Déverrouiller",
    unlockPrompt: "Déverrouiller EasyPhysio",
    cancel: "Annuler",
    useCode: "Utiliser le code",
  },
  en: {
    offlineTitle: "No connection",
    offlineText: "EasyPhysio needs the internet to show your programme. Check your Wi-Fi or mobile data.",
    retry: "Try again",
    lockTitle: "EasyPhysio is locked",
    lockText: "Your health data is protected. Unlock with Face ID, your fingerprint or your phone's passcode.",
    unlock: "Unlock",
    unlockPrompt: "Unlock EasyPhysio",
    cancel: "Cancel",
    useCode: "Use passcode",
  },
  de: {
    offlineTitle: "Keine Verbindung",
    offlineText: "EasyPhysio braucht Internet, um Ihr Programm anzuzeigen. Prüfen Sie Ihr WLAN oder Ihre mobilen Daten.",
    retry: "Erneut versuchen",
    lockTitle: "EasyPhysio ist gesperrt",
    lockText: "Ihre Gesundheitsdaten sind geschützt. Entsperren Sie mit Face ID, Fingerabdruck oder dem Code Ihres Telefons.",
    unlock: "Entsperren",
    unlockPrompt: "EasyPhysio entsperren",
    cancel: "Abbrechen",
    useCode: "Code verwenden",
  },
  nl: {
    offlineTitle: "Geen verbinding",
    offlineText: "EasyPhysio heeft internet nodig om je programma te tonen. Controleer je wifi of mobiele data.",
    retry: "Opnieuw proberen",
    lockTitle: "EasyPhysio is vergrendeld",
    lockText: "Je gezondheidsgegevens zijn beschermd. Ontgrendel met Face ID, je vingerafdruk of de code van je telefoon.",
    unlock: "Ontgrendelen",
    unlockPrompt: "EasyPhysio ontgrendelen",
    cancel: "Annuleren",
    useCode: "Code gebruiken",
  },
  ja: {
    offlineTitle: "接続できません",
    offlineText: "プログラムを表示するにはインターネット接続が必要です。Wi-Fiまたはモバイルデータ通信をご確認ください。",
    retry: "再試行",
    lockTitle: "EasyPhysioはロックされています",
    lockText: "健康に関するデータを保護しています。Face ID、指紋、または端末のパスコードでロックを解除してください。",
    unlock: "ロックを解除",
    unlockPrompt: "EasyPhysioのロックを解除",
    cancel: "キャンセル",
    useCode: "パスコードを使用",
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
