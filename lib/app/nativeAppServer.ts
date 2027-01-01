import "server-only";
import { headers } from "next/headers";
import { appStepAfterAccess, phoneFromUserAgent } from "./storeLinks";
import { appPlaysOwnOpening, nativePlatformFromUserAgent, printModeFromUserAgent, type NativePlatform } from "./nativeApp";

/** Plateforme de l'appli mobile qui affiche cette page, ou null dans un navigateur. */
export async function nativeAppPlatform(): Promise<NativePlatform | null> {
  return nativePlatformFromUserAgent((await headers()).get("user-agent"));
}

/** Ouverture « EasyPhysio » à jouer par le site : « browser » (espace patient sur
 *  téléphone), « app » (appli avant la 1.0.2), « none » (l'appli la joue elle-même). */
export async function openingMode(): Promise<"browser" | "app" | "none"> {
  const ua = (await headers()).get("user-agent");
  if (!nativePlatformFromUserAgent(ua)) return "browser";
  return appPlaysOwnOpening(ua) ? "none" : "app";
}

/** Façon d'imprimer la page (components/PrintButton). */
export async function printMode() {
  return printModeFromUserAgent((await headers()).get("user-agent"));
}

/** Proposer « Installer l'appli » ? Hors de l'appli, et seulement si elle existe
 *  pour ce téléphone (ordinateur : QR code sur /appli). */
export async function canOfferApp(): Promise<boolean> {
  if (await nativeAppPlatform()) return false;
  return appStepAfterAccess(false, phoneFromUserAgent((await headers()).get("user-agent"))) === "install";
}
