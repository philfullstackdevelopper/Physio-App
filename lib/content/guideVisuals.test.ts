import { existsSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { GUIDES } from "./guides.ts";
import { GUIDE_VISUALS, SHEETS, guideThumb, type GuideVisual } from "./guideVisuals.ts";

const pub = (p: string) => existsSync(`public/${p}`);

function files(v: GuideVisual): string[] {
  const kine = (s: string) => ["fr", "en"].flatMap((l) => [`guide-visuels/kine-${s}-${l}.webp`, `guide-visuels/m-${s}-${l}.webp`]);
  const patient = (s: string) => ["fr", "en"].map((l) => `guide-visuels/patient-${s}-${l}.webp`);
  switch (v.kind) {
    case "app": return kine(v.screen);
    case "phones": return v.screens.flatMap((s) => patient(s.screen));
    case "steps": return v.steps.flatMap((s) => [...(s.kine ? kine(s.kine) : []), ...(s.patient ? patient(s.patient) : [])]);
    case "clips": return v.clips.flatMap((c) => [`videos-demo/${c.file}.mp4`, `videos-demo/${c.file}.jpg`]);
    case "sheet": {
      const s = SHEETS[v.sheet ?? "vierge"];
      return [
        ...(["fr", "en"] as const).flatMap((l) => [`guide-visuels/fiche-${v.sheet ?? "vierge"}-${l}.webp`, `telechargements/${s[l]}.pdf`, ...(s.edit ? [`telechargements/${s[l]}.${s.edit}`] : [])]),
        ...(s.letter ? [`telechargements/${s.en}-us-letter.pdf`] : []),
      ];
    }
    default: return [];
  }
}

for (const [slug, { hero, sections = {} }] of Object.entries(GUIDE_VISUALS)) {
  test(`images du guide ${slug} : parties et fichiers existent`, () => {
    const guide = GUIDES.find((g) => g.slug === slug);
    assert.ok(guide);
    for (const i of Object.keys(sections).map(Number)) {
      assert.ok(guide.text.fr.sections[i], `partie ${i} (fr)`);
      assert.ok(guide.text.en.sections[i], `partie ${i} (en)`);
    }
    for (const f of [...(hero ? [hero] : []), ...Object.values(sections)].flatMap(files)) assert.ok(pub(f), f);
    for (const l of ["fr", "en"] as const) assert.ok(pub(guideThumb(slug, l)!.slice(1)), `vignette ${l}`);
  });
}
