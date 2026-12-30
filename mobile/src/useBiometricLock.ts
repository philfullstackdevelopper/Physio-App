import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { LOCK_AFTER_MS } from "./config";
import { TEXTS } from "./texts";

// Verrouillage par Face ID / empreinte (données de santé) : au lancement, puis
// après LOCK_AFTER_MS en arrière-plan. Seulement si le téléphone a Face ID ou
// une empreinte enregistrée ; sinon l'appli ne se verrouille pas. Le code du
// téléphone reste accepté en secours.
//
// `inPrivateArea` : l'écran affiché est-il l'espace du patient ou du kiné ?
// (null : pas encore su.) Personne de connecté = rien à protéger : pas de verrou
// devant une invitation, ni juste après la première connexion (2026-12-30).
export function useBiometricLock(inPrivateArea: boolean | null) {
  const [available, setAvailable] = useState(false);
  const [locked, setLocked] = useState(false);
  const backgroundAt = useRef<number | null>(null);

  useEffect(() => {
    (async () => {
      const ok = (await LocalAuthentication.hasHardwareAsync()) && (await LocalAuthentication.isEnrolledAsync());
      setAvailable(ok);
      if (ok) setLocked(true);
    })();
  }, []);

  useEffect(() => {
    if (!available) return;
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "background") backgroundAt.current = Date.now();
      if (state === "active" && backgroundAt.current && Date.now() - backgroundAt.current > LOCK_AFTER_MS) setLocked(true);
      if (state === "active") backgroundAt.current = null;
    });
    return () => sub.remove();
  }, [available]);

  const unlock = useCallback(async () => {
    const res = await LocalAuthentication.authenticateAsync({
      promptMessage: TEXTS.unlockPrompt,
      cancelLabel: TEXTS.cancel,
      fallbackLabel: TEXTS.useCode,
    });
    if (res.success) setLocked(false);
  }, []);

  useEffect(() => {
    if (inPrivateArea === false) setLocked(false);
  }, [inPrivateArea]);

  // Face ID se lance tout seul ; le bouton ne sert que si on l'a refusé.
  const visible = available && locked && inPrivateArea === true;
  useEffect(() => {
    if (visible && AppState.currentState === "active") void unlock();
  }, [visible, unlock]);

  return { locked: visible, unlock };
}
