// Jusqu'où les articles sont lus (événement « article_lu », components/ReadingTracker.tsx).
// Lecture seule. Lancer : node --env-file=.env.local scripts/lecture-articles.mjs [jours]
const days = Math.min(365, Math.max(1, Number(process.argv[2]) || 28));
const key = process.env.POSTHOG_PERSONAL_API_KEY;
if (!key) {
  console.error("POSTHOG_PERSONAL_API_KEY manque (.env.local).");
  process.exit(1);
}
const query = `
  select page, count() lectures, round(median(pourcent)) pourcent_median, round(100 * countIf(pourcent >= 90) / count()) finis_pct,
         round(median(secondes)) secondes_medianes, round(median(partie), 1) partie_mediane, max(parties) parties, round(median(video)) video_secondes
  from (
    select properties.page page, properties.vue vue, max(toFloat(properties.pourcent)) pourcent, max(toFloat(properties.secondes)) secondes,
           max(toFloat(properties.partie)) partie, max(toFloat(properties.parties)) parties, max(toFloat(properties.video_secondes)) video
    from events where event = 'article_lu' and timestamp > now() - interval ${days} day
    group by page, vue
  ) group by page order by lectures desc limit 200`;
const res = await fetch("https://eu.posthog.com/api/projects/334834/query/", {
  method: "POST",
  headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query: { kind: "HogQLQuery", query } }),
});
const data = await res.json();
if (!res.ok) {
  console.error(res.status, data.detail ?? data);
  process.exit(1);
}
console.log(`Articles lus, ${days} derniers jours (moins de 20 lectures : ne rien conclure)`);
if (data.results.length) console.table(data.results.map((r) => Object.fromEntries(data.columns.map((c, i) => [c, r[i]]))));
else console.log("Aucune lecture enregistrée.");
