"use client";

import { useEffect } from "react";
import { setOwnDevice } from "@/lib/analytics/ownDevice";

/** Affiché seulement quand l'administrateur est connecté : son appareil n'est
 *  plus compté dans la mesure d'audience (lib/analytics/ownDevice.ts). */
export default function MarkOwnDevice() {
  useEffect(() => setOwnDevice(true), []);
  return null;
}
