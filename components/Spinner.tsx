/** Rond d'attente discret (écrans de passage de la connexion et de l'inscription). */
export default function Spinner({ label }: { label?: string }) {
  return (
    <div role="status" aria-label={label} className="flex justify-center py-6">
      <span aria-hidden className="h-7 w-7 animate-spin rounded-full border-[2.5px] border-slate-300 border-t-blue-700 motion-reduce:[animation-duration:2.5s]" />
    </div>
  );
}
