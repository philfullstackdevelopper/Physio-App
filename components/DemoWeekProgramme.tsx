"use client";

// La frise de la fiche patient (KineWeekProgramme), dans la démo : mêmes
// écrans, mais ce que le visiteur assigne ou modifie s'affiche vraiment
// (lib/demo/programme.ts, alimenté par DemoShell à chaque formulaire).

import { useEffect, useSyncExternalStore, type ComponentProps } from "react";
import KineWeekProgramme from "@/components/KineWeekProgramme";
import { editedProgramme, registerDemoProgramme, subscribeDemoProgramme } from "@/lib/demo/programme";

export default function DemoWeekProgramme(props: ComponentProps<typeof KineWeekProgramme>) {
  const { patientId, assignments, workoutsById, addableWorkouts, addableExercises } = props;
  const edited = useSyncExternalStore(
    subscribeDemoProgramme,
    () => editedProgramme(patientId),
    () => null,
  );
  useEffect(() => {
    registerDemoProgramme(patientId, { assignments, workoutsById, addableWorkouts, addableExercises });
  }, [patientId, assignments, workoutsById, addableWorkouts, addableExercises]);
  return <KineWeekProgramme {...props} assignments={edited?.assignments ?? assignments} workoutsById={edited?.workoutsById ?? workoutsById} />;
}
