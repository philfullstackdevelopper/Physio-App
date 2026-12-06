# Tribune pour le Journal du Net (rubrique Chroniques) — gratuite

> **Comment publier :** créer un compte chroniqueur sur https://www.journaldunet.com/account/signup (lien « Vous souhaitez rejoindre l'équipe des chroniqueurs ? » de https://www.journaldunet.com/chronique/), puis proposer ce texte. Le JDN refuse les textes publicitaires : le ton reste celui d'un retour d'expérience. Un seul lien vers easyphysio.fr, dans la signature.

**Titre :** Applis de santé : l'hébergement HDS n'est pas une option, c'est le point de départ

**Chapeau :** Une application qui suit la rééducation d'un patient manipule des données de santé dès la première séance. En France, cela impose un hébergeur certifié HDS. Retour d'expérience d'un fondateur qui a dû migrer avant son lancement.

---

Quand on lance une application de santé, on pense d'abord au produit : l'écran du patient, celui du soignant, le parcours d'inscription. L'hébergement des données vient souvent plus tard, comme un détail technique. C'est une erreur que j'ai failli faire.

## Une donnée de santé apparaît plus tôt qu'on ne croit

EasyPhysio aide les kinésithérapeutes à suivre les exercices de leurs patients entre deux séances. À première vue, rien de très médical : des exercices, des répétitions, des messages. Mais dès que le patient note sa douleur à la fin d'une séance, qu'il indique sa situation ou écrit à son kiné, l'application héberge des données de santé.

En France, l'article L.1111-8 du Code de la santé publique impose qu'un prestataire qui héberge des données de santé pour le compte d'un tiers soit certifié HDS (Hébergeur de Données de Santé). Ce n'est pas une bonne pratique : c'est une obligation légale.

## Ce que la migration m'a appris

Nous avons commencé sur une infrastructure grand public, comme beaucoup de projets. Avant le lancement, nous avons migré vers un hébergeur certifié HDS en France. Trois enseignements :

1. **Le plus tôt est le moins cher.** Migrer une base existante demande de copier les données, de vérifier qu'aucune ne manque, de refaire les accès. Démarrer directement sur un hébergement HDS évite tout ce travail.
2. **Lire la documentation de l'hébergeur, pas les rumeurs.** Nous avons perdu des semaines à croire qu'une seule région de notre hébergeur était certifiée. En réalité, la certification dépendait de l'option choisie à la création de l'application, pas de la région. Une question au support aurait suffi.
3. **L'hébergement ne fait pas tout.** Il faut aussi que chaque soignant ne voie que ses patients, que le patient donne son accord avant d'utiliser l'application, et qu'il puisse exporter ou supprimer ses données. Chez nous, ces règles sont appliquées par la base de données elle-même, pas seulement par l'affichage.

## Un argument, pas une contrainte

Pour les soignants, la question « où sont hébergées les données ? » est devenue un critère de choix. Un kiné qui compare des logiciels d'exercices la pose, et il a raison. Pouvoir répondre « en France, chez un hébergeur certifié HDS » est un argument simple, vérifiable, et rassurant pour ses patients.

Mon conseil aux fondateurs de la santé numérique : posez la question de l'hébergement dès la première ligne de code. Elle coûte beaucoup moins cher à ce moment-là.

---

*Philippe Maupain, fondateur d'EasyPhysio (easyphysio.fr), une application de suivi des exercices de rééducation entre deux séances de kinésithérapie.*
