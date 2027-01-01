// Fiches d'exercices publiques (/exercices et /exercices/<slug>, 2026-12-31),
// en français seulement pour ce premier lot de 12.
//
// - Mise en ligne décidée par Philippe le 2026-12-31. Aucun kiné n'a relu ces
//   textes : ne jamais écrire « relu par un kiné » sur la page tant que ce n'est
//   pas vrai.
// - Les étapes partent des consignes de l'appli (table exercises) et doivent
//   rester d'accord avec la vidéo montrée.
// - Pas de promesse de soin (« soigne la sciatique ») ni de dosage inventé : le
//   seul repère chiffré est celui de l'ACSM 2011 (ACSM_SOURCE), adultes en
//   bonne santé.
// - Vidéos : copies légères de videos-tournage/r2 dans public/exercices-video.

export type ExerciseKind = "stretch" | "strength" | "control";

export interface ExercisePage {
  slug: string;
  /** Nom court : liste, fil d'Ariane. */
  name: string;
  /** Avec l'article, pour les intertitres : « la planche ». */
  the: string;
  area: "Hanche et cuisse" | "Dos et abdominaux" | "Cou et épaules" | "Mollet et pied";
  kind: ExerciseKind;
  /** Fichier de public/exercices-video (sans extension) et durée en secondes. */
  video: string;
  seconds: number;
  updated: string;
  title: string;
  seoTitle: string;
  description: string;
  answer: string;
  gear: string;
  steps: string[];
  muscles: string;
  mistakes: { wrong: string; right: string }[];
  /** Du plus facile au plus difficile. */
  levels: { name: string; how: string }[];
  dose: string;
  faq: { q: string; a: string }[];
  related: string[];
}

export const EXERCISES_PUBLISHED = "2026-12-31";

export const ACSM_SOURCE = {
  label: "American College of Sports Medicine, recommandations d'activité physique pour les adultes en bonne santé, 2011 (en anglais)",
  url: "https://pubmed.ncbi.nlm.nih.gov/21694556/",
};

const U = "2026-12-31";

export const EXERCISE_PAGES: ExercisePage[] = [
  {
    slug: "etirement-psoas",
    name: "Étirement du psoas",
    the: "l'étirement du psoas",
    area: "Hanche et cuisse",
    kind: "stretch",
    video: "kneeling-hip-flexor-stretch",
    seconds: 6,
    updated: U,
    title: "Étirement du psoas : le faire debout, en vidéo",
    seoTitle: "Étirement du psoas : vidéo et erreurs à éviter",
    description: "L'étirement du psoas debout, un pied sur un support : vidéo, étapes, erreurs fréquentes et version genou au sol.",
    answer: "Posez un pied à plat sur une table basse ou un banc, gardez l'autre jambe tendue derrière vous, puis avancez doucement le bassin. L'étirement se sent à l'avant de la hanche de la jambe restée en arrière, pas dans le bas du dos.",
    gear: "Un support stable : banc, marche haute, table basse",
    steps: [
      "Placez-vous debout face au support et posez un pied à plat dessus.",
      "Appuyez les avant-bras sur le genou avant pour vous stabiliser.",
      "Gardez la jambe arrière tendue, le pied au sol.",
      "Avancez doucement le bassin jusqu'à sentir l'étirement à l'avant de la hanche arrière.",
      "Tenez la position en respirant normalement, puis changez de côté.",
    ],
    muscles: "Le psoas part des vertèbres lombaires, traverse le bassin et s'attache en haut du fémur. Avec le muscle iliaque, il sert à lever la cuisse. Comme il plie la hanche, on l'étire en faisant l'inverse : la cuisse part en arrière du bassin. Le droit fémoral, à l'avant de la cuisse, s'étire souvent en même temps.",
    mistakes: [
      { wrong: "Creuser le bas du dos pour aller plus loin", right: "Serrez légèrement la fesse de la jambe arrière. Le bassin se redresse et l'étirement revient à l'avant de la hanche." },
      { wrong: "Se pencher en avant sans bouger le bassin", right: "C'est le bassin qui avance. Le buste suit." },
      { wrong: "Donner des à-coups", right: "Avancez lentement, puis restez immobile." },
    ],
    levels: [
      { name: "Plus facile", how: "Un support plus bas, comme une marche d'escalier, et une main posée sur un mur." },
      { name: "Version de la vidéo", how: "Le pied sur un support haut, la jambe arrière tendue." },
      { name: "Genou au sol", how: "En fente basse, le genou arrière posé sur un coussin : poussez légèrement le bassin vers l'avant." },
    ],
    dose: "On compte en secondes, pas en répétitions.",
    faq: [
      { q: "Où doit-on sentir l'étirement du psoas ?", a: "À l'avant de la hanche de la jambe arrière, parfois jusqu'en haut de la cuisse. Si vous le sentez surtout dans le bas du dos, reculez un peu et serrez la fesse arrière." },
      { q: "Peut-on étirer le psoas sans se mettre à genoux ?", a: "Oui, c'est l'intérêt de la version montrée dans la vidéo : le genou ne touche jamais le sol." },
      { q: "Faut-il étirer les deux côtés ?", a: "On fait en général les deux, l'un après l'autre. Si votre kiné vous a demandé un seul côté, suivez sa consigne." },
    ],
    related: ["pont-fessier", "squat-bulgare", "etirement-mollet"],
  },
  {
    slug: "planche",
    name: "Planche (gainage)",
    the: "la planche",
    area: "Dos et abdominaux",
    kind: "control",
    video: "plank",
    seconds: 7,
    updated: U,
    title: "Gainage : comment bien faire la planche",
    seoTitle: "Gainage planche : la bonne position en vidéo",
    description: "La planche sur les avant-bras en vidéo : position du bassin, erreurs qui font mal au dos, versions plus faciles et durée.",
    answer: "En appui sur les avant-bras et la pointe des pieds, formez une ligne droite de la tête aux chevilles et tenez-la. Dès que le bassin descend ou monte, la série est finie : une planche courte et droite vaut mieux qu'une longue planche creusée.",
    gear: "Aucun, ou un tapis pour les coudes",
    steps: [
      "Posez les avant-bras au sol, les coudes sous les épaules.",
      "Tendez les jambes et appuyez-vous sur la pointe des pieds.",
      "Serrez les fesses et le ventre pour aligner chevilles, bassin, épaules et tête.",
      "Regardez le sol, entre vos mains.",
      "Tenez en respirant, puis reposez les genoux.",
    ],
    muscles: "La planche fait travailler les abdominaux sans mouvement : le grand droit devant, les obliques sur les côtés et le transverse, plus profond. Leur rôle ici est d'empêcher le bas du dos de se creuser. Les épaules, les fessiers et l'avant des cuisses tiennent le reste du corps.",
    mistakes: [
      { wrong: "Laisser le bassin s'affaisser", right: "C'est l'erreur qui tire dans le bas du dos. Serrez les fesses, ou posez les genoux." },
      { wrong: "Lever les fesses vers le plafond", right: "L'exercice devient plus facile, mais les abdominaux travaillent moins. Filmez-vous de côté pour vérifier." },
      { wrong: "Bloquer la respiration", right: "Comptez à voix haute : on ne peut pas compter en retenant son souffle." },
    ],
    levels: [
      { name: "Debout contre un mur", how: "Avant-bras sur le mur, pieds reculés d'un pas, corps bien droit." },
      { name: "Sur les genoux", how: "Même position au sol, les genoux posés, une ligne droite des genoux à la tête." },
      { name: "Version de la vidéo", how: "Sur les avant-bras et la pointe des pieds." },
      { name: "Plus difficile", how: "Levez un pied de quelques centimètres sans tourner le bassin." },
    ],
    dose: "On compte le temps où la position reste droite. Arrêtez le chronomètre quand elle se dégrade, pas quand vous n'en pouvez plus.",
    faq: [
      { q: "Combien de temps tenir la planche ?", a: "Il n'existe pas de durée officielle. Notez combien de secondes vous tenez sans que le bassin bouge : c'est votre point de départ, à augmenter peu à peu." },
      { q: "Pourquoi la planche me fait mal au dos ?", a: "Souvent parce que le bassin descend et que le bas du dos se creuse. Passez à la version sur les genoux. Si la douleur reste, arrêtez et parlez-en à votre kiné ou à votre médecin." },
      { q: "La planche fait-elle perdre du ventre ?", a: "Non, pas à elle seule. Elle renforce les abdominaux, mais aucun exercice ne fait fondre la graisse à un endroit choisi." },
    ],
    related: ["dead-bug", "bird-dog", "pont-fessier"],
  },
  {
    slug: "squat",
    name: "Squat",
    the: "le squat",
    area: "Hanche et cuisse",
    kind: "strength",
    video: "bodyweight-squat",
    seconds: 14,
    updated: U,
    title: "Squat sans poids : la bonne position, étape par étape",
    seoTitle: "Squat : la bonne position en vidéo, sans matériel",
    description: "Le squat au poids du corps en vidéo : placement des pieds, profondeur, genoux, erreurs fréquentes et version avec chaise.",
    answer: "Pieds écartés à la largeur des épaules, reculez les fesses comme pour vous asseoir, puis remontez en poussant dans le sol. Gardez les talons posés et le dos droit. Descendez seulement aussi bas que vous le contrôlez.",
    gear: "Aucun, ou une chaise pour débuter",
    steps: [
      "Écartez les pieds à la largeur des épaules, les pointes un peu ouvertes si c'est plus confortable.",
      "Tendez les bras devant vous ou joignez les mains pour l'équilibre.",
      "Pliez les hanches et les genoux en même temps, les fesses vers l'arrière.",
      "Descendez jusqu'à ce que les cuisses soient parallèles au sol, ou moins bas.",
      "Poussez dans tout le pied pour remonter.",
    ],
    muscles: "Le squat fait surtout travailler les quadriceps, à l'avant des cuisses, et les grands fessiers. Les adducteurs, à l'intérieur des cuisses, participent à la remontée. Les muscles du dos et du ventre maintiennent le buste.",
    mistakes: [
      { wrong: "Décoller les talons", right: "Descendez moins bas, ou écartez un peu plus les pieds." },
      { wrong: "Laisser les genoux rentrer l'un vers l'autre", right: "Gardez chaque genou dans la direction des orteils." },
      { wrong: "Arrondir le dos en bas", right: "Arrêtez la descente juste avant le moment où le dos s'arrondit." },
    ],
    levels: [
      { name: "Avec une chaise", how: "Asseyez-vous et relevez-vous d'une chaise, sans vous laisser tomber dessus." },
      { name: "Moins bas", how: "Un quart de la descente, une main sur un plan de travail." },
      { name: "Version de la vidéo", how: "Au poids du corps, sans appui." },
      { name: "Plus difficile", how: "Descendez en trois secondes, ou tenez un poids contre la poitrine." },
    ],
    dose: "Choisissez une version où la dernière répétition ressemble encore à la première.",
    faq: [
      { q: "Les genoux peuvent-ils dépasser les orteils ?", a: "Oui, cela arrive naturellement quand on descend, surtout avec de longues cuisses. Le plus utile est de garder les talons au sol et les genoux dans l'axe des pieds." },
      { q: "Jusqu'où faut-il descendre ?", a: "Jusqu'à la hauteur que vous contrôlez sans douleur. Le squat complet n'est pas obligatoire pour travailler les cuisses." },
      { q: "Que faire si le squat fait mal au genou ?", a: "Essayez moins bas, ou avec une chaise. Si la douleur persiste, ou si le genou gonfle ou se bloque, arrêtez et demandez l'avis d'un professionnel de santé." },
    ],
    related: ["chaise", "squat-bulgare", "souleve-de-terre-roumain"],
  },
  {
    slug: "squat-bulgare",
    name: "Squat bulgare (fente bulgare)",
    the: "le squat bulgare",
    area: "Hanche et cuisse",
    kind: "strength",
    video: "bulgarian-split-squat",
    seconds: 9,
    updated: U,
    title: "Squat bulgare (ou fente bulgare) : vidéo et placement",
    seoTitle: "Squat bulgare ou fente bulgare : vidéo et placement",
    description: "Squat bulgare et fente bulgare, c'est le même exercice : vidéo, distance du banc, muscles, erreurs et versions plus faciles.",
    answer: "Le squat bulgare et la fente bulgare sont le même exercice : un pied posé derrière vous sur un banc, vous pliez la jambe avant, puis vous poussez pour remonter. C'est la jambe avant qui travaille ; celle de derrière sert à l'équilibre.",
    gear: "Un banc ou une chaise calée contre un mur",
    steps: [
      "Tournez le dos au banc et avancez d'un grand pas.",
      "Posez le dessus ou la pointe du pied arrière sur le banc.",
      "Pliez le genou avant et descendez à la verticale.",
      "Descendez jusqu'à ce que la cuisse avant soit parallèle au sol, ou moins bas.",
      "Poussez dans le pied avant pour remonter, puis changez de jambe à la fin de la série.",
    ],
    muscles: "Le quadriceps et le grand fessier de la jambe avant font l'essentiel. Le moyen fessier, sur le côté de la hanche, empêche le bassin de basculer. À l'arrière, on sent souvent un étirement à l'avant de la cuisse : c'est normal dans cette position.",
    mistakes: [
      { wrong: "Se placer trop près du banc", right: "Si le talon avant se décolle, avancez le pied d'une dizaine de centimètres." },
      { wrong: "Pousser avec la jambe arrière", right: "Gardez le poids sur le pied avant. La jambe arrière ne fait que stabiliser." },
      { wrong: "Laisser le genou avant partir vers l'intérieur", right: "Ralentissez et gardez-le dans la direction des orteils." },
    ],
    levels: [
      { name: "Fente fixe", how: "Le même mouvement, les deux pieds au sol." },
      { name: "Avec un appui", how: "Pied arrière sur le banc, une main sur un mur." },
      { name: "Version de la vidéo", how: "Sans appui et sans poids." },
      { name: "Plus difficile", how: "Un poids dans chaque main." },
    ],
    dose: "Comptez chaque jambe séparément et commencez par la moins forte.",
    faq: [
      { q: "Quelle est la différence entre squat bulgare et fente bulgare ?", a: "Aucune : ce sont deux noms du même exercice. En anglais, on l'appelle « Bulgarian split squat »." },
      { q: "À quelle distance du banc se placer ?", a: "Assez loin pour garder le talon avant au sol en bas du mouvement. Faites deux ou trois essais sans poids, puis repérez la place du pied." },
      { q: "Pourquoi est-ce que je perds l'équilibre ?", a: "Les pieds sont souvent alignés comme sur un fil. Décalez le pied avant de quelques centimètres sur le côté et fixez un point devant vous." },
    ],
    related: ["squat", "etirement-psoas", "chaise"],
  },
  {
    slug: "pont-fessier",
    name: "Pont fessier",
    the: "le pont fessier",
    area: "Hanche et cuisse",
    kind: "strength",
    video: "glute-bridge",
    seconds: 9,
    updated: U,
    title: "Pont fessier : comment bien le faire, en vidéo",
    seoTitle: "Pont fessier : vidéo, muscles et erreurs à éviter",
    description: "Le pont fessier en vidéo : étapes, muscles, pourquoi on le sent dans les cuisses ou le dos, et comment le rendre plus difficile.",
    answer: "Allongé sur le dos, genoux pliés, serrez les fesses et levez le bassin jusqu'à former une ligne droite entre les épaules, les hanches et les genoux. Redescendez lentement. Le mouvement vient des fesses, pas du bas du dos.",
    gear: "Aucun, ou un tapis",
    steps: [
      "Allongez-vous sur le dos, genoux pliés, pieds à plat.",
      "Laissez les bras le long du corps.",
      "Serrez les fesses, puis soulevez le bassin.",
      "Arrêtez-vous quand épaules, hanches et genoux sont alignés.",
      "Redescendez lentement, sans vous laisser tomber.",
    ],
    muscles: "Le grand fessier fait la plus grande partie du travail : il pousse la cuisse vers l'arrière du bassin. Les ischio-jambiers, à l'arrière des cuisses, l'aident. Plus les pieds sont loin des fesses, plus ils travaillent.",
    mistakes: [
      { wrong: "Monter le plus haut possible en creusant le dos", right: "Arrêtez-vous à la ligne droite épaules, hanches, genoux." },
      { wrong: "Pousser sur la pointe des pieds", right: "Gardez les talons posés, orteils détendus." },
      { wrong: "Retomber d'un coup", right: "Mettez au moins autant de temps à descendre qu'à monter." },
    ],
    levels: [
      { name: "Plus facile", how: "Levez le bassin de quelques centimètres seulement, puis augmentez la hauteur." },
      { name: "Version de la vidéo", how: "Les deux pieds au sol." },
      { name: "Avec une pause", how: "Restez trois secondes en haut à chaque répétition." },
      { name: "Sur une jambe", how: "Une jambe tendue dans le vide, le bassin toujours à l'horizontale." },
    ],
    dose: "Quand la version à deux jambes devient facile, passez à la suivante plutôt que d'ajouter des répétitions sans fin.",
    faq: [
      { q: "Pourquoi je sens le pont fessier dans les cuisses et pas dans les fesses ?", a: "Vos pieds sont peut-être trop loin. Rapprochez-les des fesses et serrez les fesses avant de monter." },
      { q: "Quelle différence avec le hip thrust ?", a: "Dans le hip thrust, le haut du dos est posé sur un banc. Le bassin parcourt plus de distance et on ajoute souvent une barre. Le pont fessier se fait au sol, sans matériel." },
      { q: "Et si le bas du dos tire ?", a: "Montez moins haut et gardez le ventre légèrement serré. Si la gêne continue, arrêtez et parlez-en à votre kiné." },
    ],
    related: ["bird-dog", "souleve-de-terre-roumain", "squat"],
  },
  {
    slug: "souleve-de-terre-roumain",
    name: "Soulevé de terre roumain",
    the: "le soulevé de terre roumain",
    area: "Hanche et cuisse",
    kind: "strength",
    video: "romanian-deadlift",
    seconds: 11,
    updated: U,
    title: "Soulevé de terre roumain : apprendre le geste sans charge",
    seoTitle: "Soulevé de terre roumain : le geste en vidéo",
    description: "Le soulevé de terre roumain en vidéo, d'abord sans poids : charnière de hanche, position du dos, muscles et erreurs fréquentes.",
    answer: "Debout, genoux à peine pliés, reculez les fesses et laissez le buste s'incliner, dos plat. Arrêtez-vous quand l'arrière des cuisses s'étire, puis ramenez le bassin vers l'avant. Apprenez-le sans poids avant de prendre une charge.",
    gear: "Aucun pour apprendre, puis haltères ou barre",
    steps: [
      "Tenez-vous debout, pieds écartés à la largeur du bassin.",
      "Pliez légèrement les genoux et gardez cet angle pendant tout le mouvement.",
      "Reculez les fesses, comme pour fermer une porte derrière vous.",
      "Laissez le buste s'incliner et les mains descendre près des jambes, le dos le plus droit possible.",
      "Quand l'arrière des cuisses tire, serrez les fesses et redressez-vous.",
    ],
    muscles: "Les ischio-jambiers, à l'arrière des cuisses, et les grands fessiers freinent la descente, puis redressent le corps. Les muscles le long de la colonne travaillent sans bouger pour garder le dos droit.",
    mistakes: [
      { wrong: "Arrondir le dos pour toucher le sol", right: "Il n'y a rien à toucher. Arrêtez-vous sous les genoux si c'est là que le dos commence à s'arrondir." },
      { wrong: "Plier les genoux comme dans un squat", right: "Les genoux ne changent presque pas d'angle : ce sont les hanches qui reculent." },
      { wrong: "Éloigner la charge du corps", right: "Faites glisser les mains ou la barre le long des cuisses." },
    ],
    levels: [
      { name: "Contre un mur", how: "Dos au mur, à un pas de distance : reculez les fesses jusqu'à le toucher." },
      { name: "Version de la vidéo", how: "Sans charge, mains le long des jambes." },
      { name: "Avec haltères", how: "Un poids léger dans chaque main, près des cuisses." },
      { name: "Sur une jambe", how: "L'autre jambe part en arrière pendant que le buste descend." },
    ],
    dose: "Ajoutez du poids seulement quand le dos reste droit sur toute la série.",
    faq: [
      { q: "Quelle différence avec le soulevé de terre classique ?", a: "Le classique part du sol à chaque répétition, avec les genoux plus pliés. Le roumain part de la position debout et ne redescend pas la charge jusqu'au sol." },
      { q: "Et avec le soulevé de terre jambes tendues ?", a: "Les deux se ressemblent. Dans la version roumaine, les genoux restent un peu pliés et c'est le recul des hanches qui guide le mouvement." },
      { q: "Est-ce normal de sentir l'arrière des cuisses tirer ?", a: "Oui, un étirement à cet endroit est attendu. Une douleur vive, ou une douleur qui descend dans la jambe, ne l'est pas : arrêtez et demandez un avis." },
    ],
    related: ["pont-fessier", "squat", "bird-dog"],
  },
  {
    slug: "etirement-trapeze",
    name: "Étirement du trapèze",
    the: "l'étirement du trapèze",
    area: "Cou et épaules",
    kind: "stretch",
    video: "upper-trap-stretch",
    seconds: 7,
    updated: U,
    title: "Étirement du trapèze : la version debout, mains dans le dos",
    seoTitle: "Étirement du trapèze : vidéo et bons gestes",
    description: "Étirer le trapèze supérieur debout, sans tirer sur la tête : vidéo, étapes, erreurs fréquentes et version assise au bureau.",
    answer: "Mains dans le dos, attrapez le poignet du côté à étirer et tirez-le doucement vers le bas. Penchez ensuite l'oreille vers l'épaule opposée. L'étirement se sent sur le côté du cou, entre l'oreille et l'épaule.",
    gear: "Aucun",
    steps: [
      "Tenez-vous debout, épaules relâchées, et passez les mains dans le dos.",
      "Avec l'autre main, attrapez le poignet du côté à étirer.",
      "Tirez doucement ce bras vers le bas pour abaisser l'épaule.",
      "Penchez la tête du côté opposé, l'oreille vers l'épaule.",
      "Tenez la position en respirant, puis changez de côté.",
    ],
    muscles: "Le trapèze est un grand muscle plat qui va de la base du crâne au milieu du dos. Cet étirement vise sa partie haute, celle qui monte l'épaule vers l'oreille. C'est pour cela qu'on abaisse l'épaule avant de pencher la tête.",
    mistakes: [
      { wrong: "Laisser l'épaule remonter", right: "Gardez une légère traction du poignet vers le bas pendant tout l'étirement." },
      { wrong: "Tourner la tête au lieu de la pencher", right: "Regardez droit devant : le nez ne change pas de direction." },
      { wrong: "Forcer pour poser l'oreille sur l'épaule", right: "Une tension légère suffit. Le cou n'a pas à aller au bout de son mouvement." },
    ],
    levels: [
      { name: "Plus doux", how: "Penchez seulement la tête, les bras le long du corps." },
      { name: "Version de la vidéo", how: "Debout, une main tirant le poignet dans le dos." },
      { name: "Assis au bureau", how: "Une main tient le bord de la chaise, la tête se penche de l'autre côté." },
    ],
    dose: "Entrez et sortez lentement de la position, surtout le matin.",
    faq: [
      { q: "Où doit-on sentir l'étirement du trapèze ?", a: "Sur le côté du cou, entre l'oreille et l'épaule du côté dont vous tenez le poignet." },
      { q: "Peut-on le faire au bureau ?", a: "Oui, assis : tenez le bord de la chaise d'une main et penchez la tête du côté opposé." },
      { q: "Quand faut-il s'arrêter ?", a: "Si vous sentez des fourmillements dans le bras, un vertige ou une douleur vive, revenez doucement au centre et demandez un avis médical." },
    ],
    related: ["double-menton", "bird-dog", "planche"],
  },
  {
    slug: "chaise",
    name: "Chaise contre le mur",
    the: "la chaise contre le mur",
    area: "Hanche et cuisse",
    kind: "control",
    video: "wall-sit",
    seconds: 7,
    updated: U,
    title: "Exercice de la chaise contre un mur : position et durée",
    seoTitle: "Exercice de la chaise : position, muscles, durée",
    description: "L'exercice de la chaise contre un mur en vidéo : placement des pieds, angle des genoux, muscles, durée et version plus facile.",
    answer: "Dos contre un mur, descendez comme si vous étiez assis sur une chaise invisible et tenez la position. À angle droit, l'exercice est dur : commencez plus haut, avec les genoux moins pliés.",
    gear: "Un mur et un sol qui ne glisse pas",
    steps: [
      "Appuyez le dos contre un mur.",
      "Avancez les pieds d'une cinquantaine de centimètres, à la largeur du bassin.",
      "Laissez glisser le dos vers le bas.",
      "Arrêtez-vous quand les genoux sont à angle droit, ou avant.",
      "Tenez en respirant, puis remontez en poussant dans les pieds.",
    ],
    muscles: "La chaise fait surtout travailler les quadriceps, à l'avant des cuisses. Ils se contractent sans que le genou bouge : on parle d'exercice isométrique. Les fessiers et les adducteurs aident à garder la position.",
    mistakes: [
      { wrong: "Garder les pieds trop près du mur", right: "Vus de côté, les genoux doivent rester au-dessus des chevilles." },
      { wrong: "Appuyer les mains sur les cuisses", right: "Laissez les bras pendre ou croisez-les : les mains soulagent les jambes." },
      { wrong: "Descendre trop bas dès le premier jour", right: "Commencez à mi-hauteur. Vous descendrez quand la tenue deviendra facile." },
    ],
    levels: [
      { name: "Chaise haute", how: "Genoux peu pliés, comme sur un tabouret de bar." },
      { name: "Version de la vidéo", how: "Les cuisses proches de l'horizontale." },
      { name: "Plus difficile", how: "Un poids posé sur les cuisses, ou un talon décollé." },
    ],
    dose: "Notez la durée et la hauteur : vingt secondes à angle droit ne valent pas vingt secondes à mi-hauteur.",
    faq: [
      { q: "Combien de temps tenir la chaise ?", a: "Il n'y a pas de durée officielle. Partez du temps que vous tenez sans bouger ni bloquer votre souffle, puis ajoutez quelques secondes d'une semaine à l'autre." },
      { q: "Pourquoi les cuisses tremblent-elles ?", a: "Le tremblement vient de la fatigue du muscle. Il est fréquent en fin de série. Remontez un peu si vous perdez la position." },
      { q: "La chaise fait-elle mal aux genoux ?", a: "Plus on descend, plus l'avant du genou est sollicité. Si vous avez mal, remontez jusqu'à une hauteur sans douleur, ou demandez à votre kiné une autre version." },
    ],
    related: ["squat", "squat-bulgare", "etirement-mollet"],
  },
  {
    slug: "bird-dog",
    name: "Bird dog",
    the: "le bird dog",
    area: "Dos et abdominaux",
    kind: "control",
    video: "bird-dog",
    seconds: 9,
    updated: U,
    title: "Bird dog : l'exercice à quatre pattes, en vidéo",
    seoTitle: "Bird dog : exercice en vidéo, muscles et erreurs",
    description: "Le bird dog en vidéo : tendre un bras et la jambe opposée sans bouger le bassin. Étapes, muscles, erreurs, versions plus simples.",
    answer: "À quatre pattes, tendez un bras devant vous et la jambe opposée derrière, sans que le dos se creuse ni que le bassin tourne. Revenez, puis changez de côté. Le but n'est pas de lever haut, mais de rester stable.",
    gear: "Aucun, ou un tapis sous les genoux",
    steps: [
      "Mettez-vous à quatre pattes, mains sous les épaules, genoux sous les hanches.",
      "Gardez le dos plat et regardez le sol.",
      "Tendez en même temps un bras devant vous et la jambe opposée derrière.",
      "Marquez un court arrêt, le bassin face au sol.",
      "Revenez lentement et changez de côté.",
    ],
    muscles: "Les muscles le long de la colonne et les abdominaux travaillent ensemble pour empêcher le tronc de tourner. Le grand fessier lève la jambe, l'épaule porte le bras. En français, on parle aussi de quadrupédie bras-jambe opposés.",
    mistakes: [
      { wrong: "Lever la jambe trop haut", right: "Arrêtez-vous à l'horizontale. Au-delà, c'est le bas du dos qui se creuse." },
      { wrong: "Laisser le bassin basculer", right: "Imaginez un verre d'eau posé dans le creux du dos." },
      { wrong: "Enchaîner les côtés à toute vitesse", right: "Une répétition lente et stable est plus difficile, et c'est le but." },
    ],
    levels: [
      { name: "Bras seul", how: "Tendez un bras, les deux genoux restent au sol." },
      { name: "Jambe seule", how: "Tendez une jambe, les deux mains restent au sol." },
      { name: "Version de la vidéo", how: "Le bras et la jambe opposée ensemble." },
      { name: "Plus difficile", how: "Entre deux répétitions, ramenez le coude vers le genou sans reposer." },
    ],
    dose: "Comptez une répétition quand les deux côtés sont faits.",
    faq: [
      { q: "À quoi sert le bird dog ?", a: "À apprendre à garder le tronc stable pendant que les bras et les jambes bougent, comme lorsqu'on marche ou qu'on porte un sac." },
      { q: "Que faire si j'ai mal aux poignets ?", a: "Appuyez-vous sur les poings ou sur les avant-bras, avec un petit coussin si besoin." },
      { q: "Bird dog ou dead bug : quelle différence ?", a: "C'est presque le même mouvement, retourné. Le bird dog se fait à quatre pattes, le dead bug sur le dos, avec le sol pour vérifier que le dos ne se creuse pas." },
    ],
    related: ["dead-bug", "planche", "double-menton"],
  },
  {
    slug: "dead-bug",
    name: "Dead bug",
    the: "le dead bug",
    area: "Dos et abdominaux",
    kind: "control",
    video: "dead-bug",
    seconds: 13,
    updated: U,
    title: "Dead bug : l'exercice d'abdominaux sur le dos, en vidéo",
    seoTitle: "Dead bug : exercice d'abdos en vidéo, pas à pas",
    description: "Le dead bug en vidéo : comment descendre un bras et la jambe opposée sans décoller le bas du dos, muscles, erreurs et versions.",
    answer: "Sur le dos, bras vers le plafond et genoux au-dessus des hanches, descendez un bras et la jambe opposée, puis revenez. Le bas du dos ne doit pas se décoller. S'il se décolle, descendez moins bas.",
    gear: "Aucun, ou un tapis",
    steps: [
      "Allongez-vous sur le dos, bras tendus vers le plafond.",
      "Levez les genoux au-dessus des hanches, pliés à angle droit.",
      "Appuyez doucement le bas du dos contre le sol.",
      "Descendez lentement un bras derrière la tête et la jambe opposée vers le sol.",
      "Revenez au centre, puis changez de côté.",
    ],
    muscles: "Les abdominaux, dont le transverse et les obliques, retiennent le bassin et empêchent le dos de se creuser. Les muscles de l'avant de la hanche contrôlent la descente de la jambe. Le nom, « insecte mort » en anglais, vient de la position de départ.",
    mistakes: [
      { wrong: "Laisser le bas du dos se décoller", right: "Glissez une main sous vos reins pour vérifier, et réduisez la descente." },
      { wrong: "Aller trop vite", right: "Prenez deux à trois secondes pour descendre." },
      { wrong: "Retenir son souffle", right: "Soufflez pendant que le bras et la jambe descendent." },
    ],
    levels: [
      { name: "Bras seuls", how: "Les jambes restent levées, seuls les bras descendent." },
      { name: "Talon au sol", how: "Gardez le genou plié et touchez le sol du talon." },
      { name: "Version de la vidéo", how: "Un bras et la jambe opposée descendent ensemble." },
      { name: "Plus difficile", how: "Tendez complètement la jambe, sans poser le pied." },
    ],
    dose: "Arrêtez la série dès que le bas du dos se décolle.",
    faq: [
      { q: "Pourquoi l'exercice s'appelle-t-il dead bug ?", a: "Parce que la position de départ, sur le dos avec les bras et les jambes en l'air, rappelle un insecte retourné." },
      { q: "Le dead bug est-il plus facile que la planche ?", a: "Souvent, oui, car le sol porte le corps et l'on règle la difficulté en descendant plus ou moins bas." },
      { q: "Le cou se fatigue, que faire ?", a: "Laissez la tête posée au sol, avec un petit coussin si besoin. Elle n'a pas à se lever." },
    ],
    related: ["bird-dog", "planche", "pont-fessier"],
  },
  {
    slug: "etirement-mollet",
    name: "Étirement du mollet",
    the: "l'étirement du mollet",
    area: "Mollet et pied",
    kind: "stretch",
    video: "wall-calf-stretch",
    seconds: 6,
    updated: U,
    title: "Étirement du mollet contre un mur : jambe tendue ou pliée ?",
    seoTitle: "Étirement du mollet au mur : vidéo et étapes",
    description: "Étirer le mollet contre un mur, en vidéo : talon au sol, jambe tendue ou genou plié, erreurs fréquentes et durée.",
    answer: "Face à un mur, reculez une jambe, gardez-la tendue et le talon au sol, puis penchez-vous vers le mur. L'étirement se sent dans le haut du mollet arrière. En pliant un peu ce genou, vous étirez un muscle plus profond, le soléaire.",
    gear: "Un mur",
    steps: [
      "Placez-vous face à un mur, les mains dessus.",
      "Reculez une jambe et tendez-la, le pied dirigé vers le mur.",
      "Gardez le talon arrière au sol.",
      "Pliez le genou avant et penchez-vous vers le mur jusqu'à sentir l'étirement.",
      "Tenez la position, puis changez de jambe.",
    ],
    muscles: "Le mollet réunit deux muscles principaux. Les gastrocnémiens passent derrière le genou : on les étire jambe tendue. Le soléaire, dessous, s'attache plus bas que le genou : on l'étire surtout genou plié. Les deux rejoignent le talon par le tendon d'Achille.",
    mistakes: [
      { wrong: "Laisser le talon arrière se décoller", right: "Rapprochez le pied du mur jusqu'à ce que le talon reste posé." },
      { wrong: "Tourner le pied vers l'extérieur", right: "Dirigez les orteils droit vers le mur." },
      { wrong: "Faire rebondir le talon", right: "Installez-vous dans la position et ne bougez plus." },
    ],
    levels: [
      { name: "Plus doux", how: "Un pas plus court, le buste presque droit." },
      { name: "Version de la vidéo", how: "La jambe arrière tendue, le talon au sol." },
      { name: "Genou plié", how: "Même position, le genou arrière un peu fléchi, pour le soléaire." },
    ],
    dose: "Si vous faites les deux versions, comptez-les comme deux étirements.",
    faq: [
      { q: "Jambe tendue ou genou plié ?", a: "Les deux sont utiles : tendue pour les gastrocnémiens, pliée pour le soléaire. Votre kiné peut vous demander une seule des deux." },
      { q: "Pourquoi je ne sens rien ?", a: "Le pied arrière est souvent trop près du mur ou tourné vers l'extérieur. Reculez-le un peu et redressez-le." },
      { q: "Peut-on étirer un mollet douloureux ?", a: "Pas sans avis après une douleur soudaine, un claquement ou un gonflement. Une douleur au mollet avec une jambe gonflée, rouge ou chaude demande un avis médical rapide." },
    ],
    related: ["etirement-psoas", "chaise", "etirement-trapeze"],
  },
  {
    slug: "double-menton",
    name: "Double menton (rentrer le menton)",
    the: "l'exercice du double menton",
    area: "Cou et épaules",
    kind: "control",
    video: "chin-tuck",
    seconds: 8,
    updated: U,
    title: "Double menton : l'exercice de kiné pour le cou",
    seoTitle: "Exercice du double menton : le geste en vidéo",
    description: "L'exercice du double menton, ou rétraction cervicale, en vidéo : reculer la tête sans la baisser, erreurs et version allongée.",
    answer: "Assis bien droit, reculez la tête à l'horizontale, comme pour vous faire un double menton, tenez quelques secondes, puis relâchez. Le regard reste droit devant : la tête recule, elle ne se penche pas. Cet exercice travaille le cou, il ne fait pas disparaître un double menton.",
    gear: "Aucun",
    steps: [
      "Asseyez-vous bien droit et regardez devant vous.",
      "Posez un doigt sur le menton si cela vous aide.",
      "Reculez la tête tout droit, sans lever ni baisser le menton.",
      "Tenez quelques secondes.",
      "Relâchez et revenez à la position de départ.",
    ],
    muscles: "Les fléchisseurs profonds du cou, situés devant les vertèbres, se contractent pour rentrer le menton. Les petits muscles à la base du crâne s'allongent en même temps. Les kinés parlent de rétraction cervicale, et les anglophones de « chin tuck ».",
    mistakes: [
      { wrong: "Baisser le menton vers la poitrine", right: "Gardez les yeux sur un point à leur hauteur." },
      { wrong: "Pousser fort avec le doigt", right: "Le doigt guide. Ce sont les muscles du cou qui reculent la tête." },
      { wrong: "Hausser les épaules", right: "Soufflez et laissez-les descendre avant de commencer." },
    ],
    levels: [
      { name: "Allongé", how: "Sur le dos, appuyez doucement l'arrière du crâne contre le matelas, menton rentré." },
      { name: "Version de la vidéo", how: "Le buste droit, sans appui." },
      { name: "Contre un mur", how: "Le dos au mur, rapprochez l'arrière du crâne du mur." },
    ],
    dose: "Le geste est petit : un ou deux centimètres de recul suffisent.",
    faq: [
      { q: "Cet exercice supprime-t-il le double menton ?", a: "Non. Son nom vient de la grimace qu'il fait faire. Il travaille les muscles du cou, pas la graisse sous le menton." },
      { q: "Peut-on le faire au bureau ?", a: "Oui, il ne demande ni matériel ni place. Asseyez-vous droit avant de commencer." },
      { q: "Quand faut-il arrêter ?", a: "Si le mouvement donne des vertiges, des fourmillements dans un bras ou une douleur plus forte, arrêtez et demandez un avis médical." },
    ],
    related: ["etirement-trapeze", "bird-dog", "dead-bug"],
  },
];

/** Espace insécable avant « : » et « ? », pour ne jamais commencer une ligne par un signe. */
export const nb = (s: string) => s.replace(/ (?=[:;?!])/g, "\u00a0");

export const findExercise = (slug: string) => EXERCISE_PAGES.find((e) => e.slug === slug);

/** Repère de fréquence, tiré du résumé de l'ACSM 2011. */
export const DOSE: Record<ExerciseKind, string> = {
  stretch:
    "Pour un adulte en bonne santé, le Collège américain de médecine du sport conseille un total de 60 secondes par étirement, au moins deux jours par semaine. Par exemple, deux fois 30 secondes de chaque côté.",
  strength:
    "Pour un adulte en bonne santé, le Collège américain de médecine du sport conseille de renforcer chaque grand groupe de muscles deux à trois jours par semaine. Le nombre de répétitions dépend de votre niveau.",
  control:
    "Il n'y a pas de chiffre valable pour tout le monde. Le repère le plus sûr est la qualité du geste : la série s'arrête quand la position se dégrade.",
};

// Textes communs aux fiches. Ici et pas dans messages/ : ces pages n'existent
// qu'en français (comme lib/content/countryPagesFr.ts).
export const EXERCISES_HUB = {
  crumb: "Exercices",
  title: "Exercices de kiné en vidéo : bien faire le geste",
  seoTitle: "Exercices de kiné en vidéo : 12 gestes expliqués",
  description: "Squat, planche, pont fessier, étirement du psoas… 12 exercices de kiné en vidéo, avec les étapes, les erreurs fréquentes et des versions plus faciles.",
  intro: "Choisissez un exercice pour voir la vidéo, les étapes, les erreurs fréquentes et une version plus facile. Si votre kiné vous a donné une consigne différente, c'est la sienne qui compte.",
  teaser: "Exercices en vidéo : squat, planche, étirement du psoas…",
};

export const LABELS = {
  how: (e: ExercisePage) => `Comment faire ${e.the} ?`,
  mistakes: "Quelles erreurs éviter ?",
  mistakesColumns: ["Erreur", "Ce qu'il faut faire"],
  muscles: (e: ExercisePage) => (e.kind === "stretch" ? "Quels muscles sont étirés ?" : "Quels muscles travaillent ?"),
  levels: "Comment le rendre plus facile ou plus difficile ?",
  levelsColumns: ["Version", "Comment faire"],
  dose: "Combien de temps et combien de fois ?",
  stop: "Quand faut-il s'arrêter ?",
  stopBody:
    "Un muscle qui chauffe ou qui tire un peu, c'est normal. Une douleur vive, qui augmente ou qui descend dans un bras ou une jambe ne l'est pas : arrêtez et parlez-en à votre kiné ou à votre médecin. Après une opération ou une blessure récente, demandez d'abord si cet exercice est pour vous.",
  gear: "Matériel",
  area: "Zone",
  related: "Exercices proches",
  all: "Tous les exercices en vidéo",
  guides: [
    { href: "/guides/exercices-kine-a-la-maison", label: "Faire ses exercices de kiné à la maison" },
    { href: "/guides/remboursement-seance-kine", label: "Remboursement d'une séance de kiné" },
    { href: "/guides/prix-seance-kine", label: "Prix d'une séance de kiné" },
    { href: "/guides/ordonnance-kine-validite-nombre-seances", label: "Ordonnance de kiné : validité et nombre de séances" },
  ],
  author: (name: string) =>
    `${name} a créé EasyPhysio après sa propre rééducation du ligament croisé antérieur. Il n'est pas kiné. Cette page explique un geste ; elle ne remplace pas l'avis de votre kiné.`,
  forKine:
    "Vous êtes kiné ? Cet exercice est dans la bibliothèque d'EasyPhysio : ajoutez-le à une séance et votre patient le retrouve en vidéo. Voir le [logiciel d'exercices pour kinés](/logiciel-exercices-kine).",
};
