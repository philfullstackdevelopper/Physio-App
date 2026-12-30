"use client";

import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

/** À poser dans un <form> : appelle `onDone` quand l'envoi est terminé (la page
 *  est à jour), pas au clic — sinon une fenêtre se ferme sur l'ancien contenu,
 *  ou reste ouverte devant le message de confirmation ou d'erreur. */
export default function FormDone({ onDone }: { onDone: () => void }) {
  const { pending } = useFormStatus();
  const was = useRef(false);
  useEffect(() => {
    if (was.current && !pending) onDone();
    was.current = pending;
  });
  return null;
}
