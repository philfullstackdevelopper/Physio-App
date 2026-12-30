# Audit complet du site, méthode « SaaS SEO », 30/12/2026

Point de départ pour les contrôles du 14 et du 30 janvier, puis de chaque trimestre.
Outils : `scripts/seo/` (parcours du site, contrôles, force des liens). Mode d'emploi : compétence `seo-playbook-easyphysio`.

## Ce qui a changé (commit 72a986d7, en ligne le 30/12)
| Point | Avant | Après |
|---|---|---|
| Descriptions de plus de 160 caractères | 2 | 0 |
| Pages traduites sans langue par défaut (x-default) | 23 | 0 |
| Fiches « application » sans note (non valables pour Google) | 20 | 0 |
| Images sans dimensions | 25 | 0 |
| Tirets longs dans les pages | 308 | 14 (dates et textes légaux) |
| Liens vers les concurrents sans nofollow | tous | 0 sur 122 |
| Liens internes cassés ou redirigés | 4 | 0 |
| Page presse | aucune | /presse et /en/press |

404 pages lues, 20 466 liens internes, 294 pages ouvertes à Google.

## Force des liens internes (rang parmi toutes nos pages, 1 = la plus forte)
| Page | Avant | Après |
|---|---|---|
| /tarifs | 20 | 8 |
| /guides/comparatif-logiciel-exercices-kine | 42 | 7 |
| /fonctionnalites | 22 | 10 |
| /guides/alternative-physitrack | 77 | 15 |
| /guides/logiciel-exercices-kine-gratuit | 78 | 14 |

Contrôle de sécurité : aucune page isolée. Seules pages en baisse : connexion et les deux inscriptions, voulu.
C'est un calcul, pas une mesure de Google. Google dit que la force d'un lien « nofollow » est perdue et non redonnée aux autres. Le gain réel vient surtout des liens ajoutés.

## Search Console au 28/12 (28 jours)
80 clics, environ 6 600 affichages, position moyenne 25,5. Environ 91 % des guides connus de Google sont indexés (116 sur 127) ; le plancher de la méthode est 75 %.

| Page | Clics | Affichages | Position (15/11 au 28/12) |
|---|---|---|---|
| /guides/prix-seance-kine | 2 | 849 | 24,9 |
| /guides/cotation-kine-ngap-2026 | 7 | 618 | 7,4 |
| /guides/forfait-fami-kine | 2 | 429 | 13,7 |
| /guides/ordonnance-kine-validite-nombre-seances | 2 | 402 | 11,9 |
| /guides/comparatif-logiciel-exercices-kine | 1 | 209 | 47,7 |
| /guides/kine-tiers-payant | 0 | 132 | 11,7 |
| /guides/logiciel-exercices-kine-gratuit | 2 | 114 | 38,7 |
| /guides/application-kine | 0 | 99 | 45,7 |
| /guides/cotisation-ordre-kine | 0 | 95 | 8,6 |
| /en/guides/alternative-wibbi-physiotec | 0 | 114 | 9,0 |
| /tarifs | 0 | 31 | 37,5 |

Plusieurs de nos pages sortent pour la même recherche : « kiné tiers payant » (3 pages), « application kiné » (3 principales), « prix séance kiné » (3). Leurs liens pointent déjà vers la bonne page. Rien à fusionner avant de voir l'effet des réécritures du 27/12.

## Volontairement non fait
- Aucun texte de guide changé : ceux du 26 et 27 décembre sont en cours de mesure.
- Aucun nouvel article : un par semaine, le mardi.
- Guides à calculateur : l'outil passe avant le bouton d'inscription.
- Pas d'échange de liens, pas de messages en série, rien sur les profils personnels.
- 14 liens entre langues gardés : la page du pays n'existe que dans cette langue.

## Visites courtes ou longues (PostHog)
51 arrivées depuis Google sur les guides, 33 mesurées : 7 courtes, 24 satisfaisantes. Médiane : 33 secondes, 28 % de la page.
Avant le 30/12, les chiffres comptent surtout les appareils de Philippe et des navigateurs de test. Aucune page n'a plus de 8 visites mesurées. On ne conclut rien. Prochaine lecture : fin janvier, à partir de 30 visites Google par page.

## Améliorations prévues, à partir du 18 janvier
| Page | Recherche vue | Changement |
|---|---|---|
| gestion-tiers-payant-kine | « gestion rejets kiné » 17 à la place 19, « suivi rejets kiné » 15 à la place 12 | Mettre « rejets » et « suivi » en tête du titre |
| forfait-fami-kine | « fami kine » 40 à la place 10, « aide à la télétransmission kiné » 17 à la place 28 | Partie sur le lien entre cette aide et le FAMI, après vérification |
| ordonnance-kine-validite | « changer de kiné avec la même ordonnance », environ 18 aux places 9 à 17 | Voir si la réponse déjà présente suffit, sinon la mettre en titre de partie |
| remboursement-seance-kine | « kiné tiers payant » 46 à la place 61 | Laisser ce sujet à kine-tiers-payant |
| logiciel-facturation-kine-prix | recherches sur Vega, places 41 à 53 | Titre de partie « Logiciel Vega kiné : tarif » |

/login reste dans Google : 85 affichages, et un patient ou un kiné qui cherche à se connecter doit la trouver.
