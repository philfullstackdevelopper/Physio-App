"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useIsDemo } from "@/components/DemoContext";

/**
 * <Link> des écrans partagés entre l'appli et la démo publique.
 *
 * Dans la démo, ces liens pointent vers /dashboard ou /patient et DemoShell les
 * redirige au clic. Next les préparait quand même d'avance : une vingtaine
 * d'appels au serveur par visite, tous renvoyés vers la connexion (audit
 * vitesse du 2026-12-21). Pour la même raison, les moteurs ne les suivent pas
 * (nofollow, 2026-12-30). Hors démo, rien ne change.
 */
export default function AppLink(props: ComponentProps<typeof Link>) {
  const demo = useIsDemo();
  return <Link {...props} prefetch={demo ? false : props.prefetch} rel={demo ? "nofollow" : props.rel} />;
}
