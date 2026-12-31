// Zone du corps de chaque pathologie de la plateforme (Philippe, 2026-12-31 :
// choisir la pathologie d'un patient par zone, pas dans une liste de 50 noms).
// Classement écrit à la main : la zone la plus travaillée par les exercices
// (mainBodyPartId) range mal beaucoup de pathologies, par exemple la sciatique
// au genou. Clé : le nom français exact de la base. Nouvelle pathologie de la
// plateforme : l'ajouter ici (sinon elle est rangée d'après ses exercices).
const AREAS: Record<string, string[]> = {
  "cheville-pied": [
    "Entorse de la cheville",
    "Fasciite plantaire",
    "Fracture de la cheville",
    "Instabilité chronique de cheville",
    "Rupture du tendon d'Achille",
    "Tendinopathie d'Achille",
  ],
  "genou-jambe": [
    "Arthrose du genou",
    "Déchirure du quadriceps",
    "Élongation des ischio-jambiers",
    "Élongation du mollet",
    "Entorse du ligament collatéral médial",
    "Méniscopathie",
    "Périostite tibiale",
    "Prothèse totale de genou",
    "Rupture du ligament croisé antérieur",
    "Syndrome de la bandelette ilio-tibiale",
    "Syndrome fémoro-patellaire",
    "Tendinopathie rotulienne",
  ],
  "hanche-fessiers": [
    "Arthrose de la hanche",
    "Conflit fémoro-acétabulaire",
    "Prothèse totale de hanche",
    "Pubalgie",
    "Syndrome du piriforme",
    "Tendinopathie des fessiers",
  ],
  "dos-lombaires": ["Dorsalgie", "Hernie discale lombaire", "Lombalgie chronique", "Sciatique", "Sténose spinale lombaire"],
  "cervicales-cou": ["Cervicalgie", "Entorse cervicale", "Syndrome croisé supérieur", "Syndrome du défilé thoracique", "Torticolis"],
  epaule: [
    "Capsulite de l'épaule",
    "Conflit sous-acromial",
    "Entorse acromio-claviculaire",
    "Instabilité de l'épaule",
    "Prothèse totale d'épaule",
    "Réparation de la coiffe des rotateurs",
    "Tendinopathie de l'épaule",
  ],
  "poignet-main-coude": [
    "Bursite du coude",
    "Entorse du poignet",
    "Fracture du poignet",
    "Rhizarthrose",
    "Syndrome du canal carpien",
    "Tendinopathie de De Quervain",
    "Tendinopathie du coude",
    "Tendinopathie du poignet",
  ],
  "equilibre-general": ["Reconditionnement physique général"],
};

/** Nom affiché de la pathologie → slug de sa zone. `dict` : français → langue
 *  de l'interface (dictionaryFor), vide en français. */
export function conditionAreaByName(dict: ReadonlyMap<string, string>): Map<string, string> {
  const out = new Map<string, string>();
  for (const [slug, names] of Object.entries(AREAS)) for (const fr of names) out.set(dict.get(fr) ?? fr, slug);
  return out;
}
