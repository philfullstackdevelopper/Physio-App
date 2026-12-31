"use client";

// Passerelle entre le site et l'appli mobile (dossier mobile/, Philippe,
// 2026-11-07). Dans un navigateur ordinaire, ce composant ne fait rien.
// Dans l'appli :
//   - il annonce à l'appli que la page est prête ; l'appli répond avec le
//     jeton de notifications du téléphone (événement « ep-native ») ;
//   - connecté : il enregistre ce jeton pour le compte (/api/push/register) ;
//   - il remplace ce qu'une vue web ne sait pas faire : enregistrer un fichier
//     (feuille de partage du téléphone) et ouvrir un « nouvel onglet » ;
//   - déconnecté (quel que soit le bouton utilisé) : il le retire
//     (/api/push/unregister), pour que ce téléphone ne reçoive plus rien.

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";

type NativeBridge = { postMessage: (message: string) => void };
type NativeEvent = { type: "push-token"; token: string; platform: "ios" | "android" };

declare global {
  interface Window {
    ReactNativeWebView?: NativeBridge;
  }
}

/** Liens que la vue web gère mal (31/12/2026) : un fichier s'affichait en texte
 *  brut à la place de l'appli, et un lien « nouvel onglet » vers le site ne
 *  répondait plus au deuxième appui. */
function onAppLinkClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a) return;
  const isFile = a.hasAttribute("download") || a.hasAttribute("data-app-file");
  if (isFile && typeof navigator.canShare === "function") {
    e.preventDefault();
    e.stopPropagation();
    void shareFile(a.href, a.getAttribute("download") || a.getAttribute("data-app-file") || "easyphysio.txt");
    return;
  }
  if (a.target === "_blank" && a.origin === window.location.origin) a.removeAttribute("target");
}

async function shareFile(href: string, name: string) {
  try {
    const res = await fetch(href);
    if (!res.ok) return;
    const blob = await res.blob();
    await navigator.share({ files: [new File([blob], name, { type: blob.type || "application/octet-stream" })] });
  } catch {
    /* partage annulé */
  }
}

const STORAGE_KEY = "ep-push-token";

export default function AppBridge() {
  const { isLoaded, isSignedIn } = useAuth();
  const [push, setPush] = useState<{ token: string; platform: "ios" | "android" } | null>(null);

  useEffect(() => {
    const bridge = window.ReactNativeWebView;
    if (!bridge) return;
    const onNative = (e: Event) => {
      const detail = (e as CustomEvent<NativeEvent>).detail;
      if (detail?.type === "push-token" && detail.token) setPush({ token: detail.token, platform: detail.platform });
    };
    window.addEventListener("ep-native", onNative);
    document.addEventListener("click", onAppLinkClick, true);
    bridge.postMessage(JSON.stringify({ type: "ready", path: window.location.pathname }));
    return () => {
      window.removeEventListener("ep-native", onNative);
      document.removeEventListener("click", onAppLinkClick, true);
    };
  }, []);

  useEffect(() => {
    if (!push || !isLoaded) return;
    let last: string | null = null;
    try {
      last = sessionStorage.getItem(STORAGE_KEY);
    } catch {
      /* stockage indisponible : on renvoie simplement */
    }
    const state = `${isSignedIn ? "in" : "out"}:${push.token}`;
    if (last === state) return;
    const url = isSignedIn ? "/api/push/register" : "/api/push/unregister";
    fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: push.token, platform: push.platform }),
    })
      .then((res) => {
        if (res.ok) {
          try {
            sessionStorage.setItem(STORAGE_KEY, state);
          } catch {
            /* rien */
          }
        }
      })
      .catch(() => {
        /* hors connexion : on réessaiera à la prochaine page */
      });
  }, [push, isLoaded, isSignedIn]);

  return null;
}
