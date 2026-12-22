#!/usr/bin/env bash
# Depuis le PC (Git Bash) : bash envoi-prospection/installer.sh
# Envoie le programme dans ~/prospection sur le serveur et le planifie. N'envoie aucun e-mail :
# tant que data/ACTIF n'existe pas (commande « lancer »), le passage planifié ne fait rien.
# Ne touche jamais au .env ni aux données déjà présents sur le serveur.
set -euo pipefail
cd "$(dirname "$0")"
DEST="${1:-reels}"
tar czf - envoyeur.py test_envoyeur.py sequences contacts.exemple.csv config.example.env README.md |
  ssh "$DEST" 'set -e; mkdir -p ~/prospection/data ~/prospection/logs; cd ~/prospection; tar xzf -
    sed -i "s/\r$//" envoyeur.py test_envoyeur.py config.example.env
    [ -f .env ] || cp config.example.env .env
    chmod 700 . data; chmod 600 .env
    # fichier séparé : la planification des Reels (crontab) reste intacte
    printf "%s\n" \
      "# Prospection EasyPhysio. Ne fait rien tant que ~/prospection/data/ACTIF n existe pas." \
      "*/5 * * * * reels cd /home/reels/prospection && /usr/bin/python3 envoyeur.py tour >> logs/tour.log 2>&1" \
      "0 3 * * 0 reels cd /home/reels/prospection && tail -n 3000 logs/tour.log > logs/tour.tmp && mv logs/tour.tmp logs/tour.log" |
      sudo tee /etc/cron.d/prospection > /dev/null
    sudo chmod 644 /etc/cron.d/prospection
    echo "Installé et planifié (envois coupés)."'
