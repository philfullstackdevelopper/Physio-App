# Envoi de prospection (« lemlist maison »)

Envoie un premier e-mail puis deux relances (J+4, J+10) depuis 2 ou 3 boîtes OVH sur easy-physio.fr, relève les réponses et fait un résumé chaque soir. Tourne sur le serveur des Reels, dans `~/prospection` (à part des Reels). Python seul, rien à installer. Ne part pas sur le site (Scalingo).

## Ce que fait le programme
- Du lundi au vendredi, 8 h 30 – 18 h, hors jours fériés et hors `PAUSES`, à intervalles irréguliers.
- 6 messages par jour et par boîte au début, 30 au bout de 11 jours d'envoi.
- France seulement : colonne `pays` = `FR` obligatoire.
- Une réponse arrête la séquence (pour tout le cabinet). « Stop », « non merci », « pas intéressé » : liste noire définitive (adresse et domaine du cabinet).
- Adresse en erreur : retirée. Trop d'erreurs sur 7 jours : envois suspendus.
- Un seul contact par cabinet. Une étape ne part jamais deux fois, même après une coupure.

## Fichiers sur le serveur (`~/prospection`)
| Fichier | Rôle |
|---|---|
| `.env` | les boîtes et leurs mots de passe (rempli par Philippe seul) |
| `data/contacts.csv` | la liste : `email;prenom;nom;cabinet;ville;pays;sequence;source;telephone` |
| `data/exclus.txt` | adresses ou `@domaines` à ne jamais contacter |
| `data/etat.sqlite` | ce qui est parti, les réponses, la liste noire |
| `data/ACTIF` | présent = les envois sont en marche |
| `sequences/*.json` | les textes et les délais |

Variables dans les textes : `{bonjour}`, `{prenom}`, `{cabinet}`, `{ville}`, ou toute autre colonne du CSV. Une variable vide = le contact est sauté (et signalé). La signature et la ligne « répondez stop » sont ajoutées par le programme.

## Commandes (depuis le PC, PowerShell)
```powershell
ssh reels "cd prospection && python3 envoyeur.py essai"
```
`essai` : montre ce qui partirait, n'envoie rien. Les autres : `verifier` (teste les boîtes, n'envoie rien), `test adresse` (un vrai message d'essai), `lancer`, `arreter`, `etat`, `appels` (qui rappeler), `fait adresse`, `stop adresse`.

Dès qu'un kiné répond, un e-mail d'alerte part avec son numéro (celui de sa réponse, sinon la colonne `telephone`). Le résumé du soir garde la liste « à rappeler » jusqu'à `fait`. Le kiné peut aussi choisir un créneau sur easyphysio.fr/kine (lien dans le premier message).

Installer ou mettre à jour (Git Bash) : `bash envoi-prospection/installer.sh`. Tests : `python3 -m unittest test_envoyeur`.
