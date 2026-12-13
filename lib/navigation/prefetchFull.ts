import type { useRouter } from "next/navigation";

type Router = Pick<ReturnType<typeof useRouter>, "prefetch">;

/**
 * Prépare une page ENTIÈRE avant le clic. Par défaut, router.prefetch() ne
 * prépare que l'écran d'attente (loading.tsx) des pages calculées à la demande,
 * c'est-à-dire toutes les nôtres. Équivalent de <Link prefetch>, pour les
 * endroits où l'adresse n'est connue qu'au dernier moment.
 */
export function prefetchFull(router: Router, href: string): void {
  // « full » existe dans Next (PrefetchKind.FULL) mais son type n'est pas exporté.
  router.prefetch(href, { kind: "full" } as unknown as Parameters<Router["prefetch"]>[1]);
}
