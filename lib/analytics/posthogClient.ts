// PostHog se charge après la page (instrumentation-client.ts) : ce qui doit
// lui être envoyé avant attend ici. Sans clé PostHog, rien ne part jamais.

import type { PostHog } from "posthog-js";

let client: PostHog | null = null;
let waiting: ((posthog: PostHog) => void)[] = [];

const safely = (fn: (posthog: PostHog) => void, posthog: PostHog) => {
  try {
    fn(posthog);
  } catch {
    // La mesure ne doit jamais gêner l'utilisateur.
  }
};

export function withPosthog(fn: (posthog: PostHog) => void) {
  if (client) safely(fn, client);
  else if (waiting.length < 20) waiting.push(fn);
}

export function posthogReady(posthog: PostHog) {
  client = posthog;
  const queued = waiting;
  waiting = [];
  for (const fn of queued) safely(fn, posthog);
}
