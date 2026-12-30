// Téléphone et tablette : les exercices dessinés passent doucement au-dessus du
// formulaire (components/AuthFrame.tsx). La liste est écrite deux fois : on
// glisse d'une moitié puis on recommence (.ruban-defile, app/globals.css).
const SLUGS = ["bodyweight-squat", "hamstring-stretch", "step-up", "glute-bridge", "doorway-chest-stretch"];

export default function ExerciseRibbon() {
  return (
    <div aria-hidden className="overflow-hidden pt-2 [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] short:pt-0 lg:hidden">
      <div className="ruban-defile flex w-max">
        {[...SLUGS, ...SLUGS].map((slug, i) => (
          <div key={i} className="mr-5 h-28 w-28 shrink-0 overflow-hidden short:h-[4.5rem] short:w-[4.5rem]">
            <div className="ei8-strip h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element -- dessin SVG local */}
              <img src={`/login-showcase/${slug}.svg`} alt="" width={4096} height={512} decoding="async" fetchPriority="low" className="h-full w-[800%] max-w-none" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
