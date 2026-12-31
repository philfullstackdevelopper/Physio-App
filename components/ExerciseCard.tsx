import Link from "next/link";
import { LABELS, nb, type ExercisePage } from "@/lib/content/exercisePages";

/** Vignette d'une fiche d'exercice : une image de sa vidéo et son nom. */
export default function ExerciseCard({ exercise: e }: { exercise: ExercisePage }) {
  return (
    <Link href={`/exercices/${e.slug}`} className="group flex gap-4 rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand sm:flex-col sm:gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element -- image déjà compressée */}
      <img src={`/exercices-video/${e.video}.jpg`} alt={e.name} width={608} height={1080} loading="lazy" className="h-28 w-24 shrink-0 rounded-xl bg-slate-200 object-cover sm:aspect-[4/5] sm:h-auto sm:w-full" />
      <span className="max-sm:self-center">
        <span className="font-display block text-pretty font-semibold leading-snug text-ink underline-offset-4 group-hover:underline sm:text-lg">{e.name}</span>
        <span className="mt-1 block text-sm leading-snug text-slate-600">{nb(`${LABELS.gear} : `)}{e.gear.charAt(0).toLowerCase() + e.gear.slice(1)}</span>
      </span>
    </Link>
  );
}
