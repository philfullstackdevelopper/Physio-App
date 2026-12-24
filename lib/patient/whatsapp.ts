/** Lien qui ouvre le WhatsApp du kiné avec un message prêt : il choisit
 *  lui-même le contact et appuie sur envoyer. Aucun numéro n'est demandé ni
 *  gardé par EasyPhysio, et rien ne part tout seul. */
export function whatsappShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
