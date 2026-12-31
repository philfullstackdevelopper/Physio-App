import { AUTHOR } from "@/lib/seo/author";

/** Portrait de l'auteur des guides. Décoratif : son nom est toujours écrit à côté. */
export default function AuthorPhoto({ size, className = "" }: { size: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- photo de 8 Ko, déjà compressée
    <img src={AUTHOR.photo} alt="" width={size} height={size} style={{ width: size, height: size }} className={`shrink-0 rounded-full object-cover ${className}`} />
  );
}
