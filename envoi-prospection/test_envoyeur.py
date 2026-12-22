"""python3 -m unittest -v test_envoyeur : aucun réseau, aucun e-mail."""
import datetime as dt
import email
import email.policy
import shutil
import tempfile
import unittest
from pathlib import Path

import envoyeur as e

LUNDI = dt.datetime(2027, 1, 11, 10, 0, tzinfo=e.PARIS)


def message(texte, **entetes):
    m = email.message.EmailMessage()
    for cle, val in entetes.items():
        m[cle.replace("_", "-")] = val
    m.set_content(texte)
    return email.message_from_bytes(bytes(m), policy=email.policy.default)


class Tests(unittest.TestCase):
    def setUp(self):
        self.dossier = Path(tempfile.mkdtemp())
        shutil.copytree(e.ICI / "sequences", self.dossier / "sequences")
        (self.dossier / "data").mkdir()
        shutil.copy(e.ICI / "contacts.exemple.csv", self.dossier / "data" / "contacts.csv")
        self.cfg = e.Reglages(self.dossier, env={"BOITE1_EMAIL": "a@easy-physio.fr", "BOITE2_EMAIL": "b@easy-physio.fr"})

    def tearDown(self):
        shutil.rmtree(self.dossier)

    def envoye(self):
        """Une base où Alice a reçu le premier message."""
        db = e.ouvrir_base(":memory:")
        db.execute("insert into envois values('alice@cabinet-un.invalid',0,'kine-sport','a@easy-physio.fr',"
                   "'Votre cabinet à Poissy','<1@easy-physio.fr>','envoye','2027-01-11','10:00')")
        return db

    def recu(self, db, texte, **entetes):
        entetes.setdefault("From", "alice@cabinet-un.invalid")
        entetes.setdefault("Subject", "Re: Votre cabinet à Poissy")
        return e.traiter(self.cfg, db, "a@easy-physio.fr", message(texte, **entetes), LUNDI)

    def test_sequence_complete_sans_doublon(self):
        partis, db = e.simuler(self.cfg, 15, LUNDI)
        cles = [(m["To"], len(str(m.get("References", "")).split())) for m in partis]
        self.assertEqual(len(cles), len(set(cles)))
        self.assertEqual(len(cles), 10 * 3)  # 10 contacts français, 3 messages chacun
        self.assertNotIn("hors-france@cabinet-belge.invalid", [m["To"] for m in partis])
        for m in partis:
            self.assertIn("répondez « stop »", m.get_content())
            self.assertIn("Philippe Maupain, EasyPhysio", m.get_content())
        jours = dict(db.execute("select etape, jour from envois where email='alice@cabinet-un.invalid'"))
        self.assertGreaterEqual((dt.date.fromisoformat(jours[1]) - dt.date.fromisoformat(jours[0])).days, 4)
        self.assertGreaterEqual((dt.date.fromisoformat(jours[2]) - dt.date.fromisoformat(jours[1])).days, 6)

    def test_montee_en_charge_et_heures(self):
        lignes = "".join(f"c{i}@cab{i}.invalid;A;B;Cab;Paris;FR;kine-sport;\n" for i in range(900))
        self.cfg.contacts.write_text("email;prenom;nom;cabinet;ville;pays;sequence;source\n" + lignes, encoding="utf-8")
        _, db = e.simuler(self.cfg, 14, LUNDI)
        par_jour = [r[0] for r in db.execute("select count(*) from envois where boite='a@easy-physio.fr' group by jour order by jour")]
        self.assertLessEqual(par_jour[0], 6)
        self.assertGreaterEqual(par_jour[0], 5)
        self.assertLessEqual(max(par_jour), 30)
        self.assertGreaterEqual(par_jour[-1], 26)
        for r in db.execute("select jour, heure from envois"):
            self.assertLess(dt.date.fromisoformat(r[0]).weekday(), 5)
            self.assertTrue("08:30" <= r[1] < "18:00", r[1])

    def test_pauses_et_feries(self):
        self.assertFalse(e.jour_ouvre(self.cfg, dt.date(2027, 3, 29)))  # lundi de Pâques
        self.cfg.pauses = [(dt.date(2026, 12, 24), dt.date(2027, 1, 4))]
        self.assertFalse(e.jour_ouvre(self.cfg, dt.date(2026, 12, 30)))
        self.assertTrue(e.jour_ouvre(self.cfg, dt.date(2027, 1, 5)))

    def test_reponse_arrete(self):
        db = self.envoye()
        self.assertEqual(self.recu(db, "Oui, appelez-moi jeudi.\n\n> Pour ne plus recevoir, répondez « stop »."), "reponse")
        self.assertTrue(e.bloque(db, "alice@cabinet-un.invalid"))
        self.assertTrue(e.bloque(db, "autre@cabinet-un.invalid"))
        self.assertFalse(db.execute("select 1 from noire").fetchone())

    def test_liste_a_rappeler(self):
        db = self.envoye()
        self.recu(db, "Oui, au 06 12 34 56 78 entre midi et deux.")
        lignes = e.liste_appels(db, {})
        self.assertIn("06 12 34 56 78", lignes[0])
        self.recu(db, "Finalement non merci.")
        self.assertEqual(e.liste_appels(db, {}), [])

    def test_refus_liste_noire(self):
        for texte in ("Non merci.", "STOP", "Merci de ne plus me contacter", "Pas intéressée, désolée"):
            db = self.envoye()
            self.assertEqual(self.recu(db, texte + "\n\nLe lun. 11 janv. 2027, Philippe a écrit :\n> bla"), "stop", texte)
            self.assertTrue(e.bloque(db, "alice@cabinet-un.invalid"))
            self.assertTrue(e.bloque(db, "secretariat@cabinet-un.invalid"))

    def test_reponse_automatique_reporte(self):
        db = self.envoye()
        self.assertEqual(self.recu(db, "Je suis absente.", Auto_Submitted="auto-replied"), "auto")
        self.assertFalse(e.bloque(db, "alice@cabinet-un.invalid"))
        self.assertEqual(e.meta(db, "report:alice@cabinet-un.invalid"), "2027-01-18")

    def test_bounce(self):
        db = self.envoye()
        genre = self.recu(db, "Delivery to alice@cabinet-un.invalid failed.\nStatus: 5.1.1",
                          From="MAILER-DAEMON@ovh.net", Subject="Undelivered Mail Returned to Sender")
        self.assertEqual(genre, "bounce")
        self.assertTrue(e.bloque(db, "alice@cabinet-un.invalid"))

    def test_panne_pendant_envoi_jamais_renvoye(self):
        class Coupe(e.Essai):
            def smtp(self, boite):
                class S:
                    def send_message(self, msg):
                        raise TimeoutError

                    def quit(self):
                        pass
                return S()
        db = e.ouvrir_base(":memory:")
        contacts = {c["email"]: c for c in e.lire_contacts(self.cfg.contacts, essai=True)[0]}
        choix = e.choisir(self.cfg, db, contacts, "a@easy-physio.fr", LUNDI.date(), {})
        with self.assertRaises(TimeoutError):
            e.envoyer_un(self.cfg, db, Coupe(), self.cfg.boites[0], choix, LUNDI)
        suivant = e.choisir(self.cfg, db, contacts, "a@easy-physio.fr", LUNDI.date() + dt.timedelta(30), {})
        self.assertNotEqual(suivant[0]["email"], choix[0]["email"])

    def test_import_sans_doublon_ni_deja_contacte(self):
        db = self.envoye()
        self.cfg.contacts.unlink()
        liste = self.dossier / "liste.csv"
        liste.write_text("Cabinet;Ville;E-mail publié;Kiné;Écrit le\n"
                         "Selarl Neuf;Paris;paul.durand@neuf-cab.invalid;Paul Durand;\n"
                         "Alice;Poissy;alice@cabinet-un.invalid;;\n"
                         "Vieux;Paris;x@vieux.invalid;;12/11\n", encoding="utf-8")
        bilan = e.importer(self.cfg, db, liste, LUNDI, pays="FR")
        self.assertEqual((bilan["ajoutés"], bilan["déjà contactés ou exclus"]), (1, 2))
        self.assertEqual(e.importer(self.cfg, db, liste, LUNDI, pays="FR")["ajoutés"], 0)
        c = e.lire_base(self.cfg)[0]
        self.assertEqual((c["prenom"], c["cabinet"], c["pays"]), ("Paul", "Neuf", "FR"))
        self.assertIn("à contacter : 1", e.texte_base(self.cfg, db))

    def test_pays_ferme_et_anglais(self):
        c = {"email": "a@clinic.invalid", "pays": "IE", "prenom": "Ann", "ville": "Cork", "langue": "en"}
        self.assertEqual(e.pays_ferme(c, {"FR"}), "IE")
        self.assertEqual(e.pays_ferme(c, {"FR", "IE"}), "")
        self.assertEqual(e.pays_ferme({"email": "a@x.be", "pays": "FR"}, {"FR"}), "BE")
        c["sequence"] = e.sequence_par_defaut(c)
        _, texte = e.rediger(self.cfg, c, e.lire_sequence(self.cfg, c["sequence"])[0])
        self.assertIn("Hello Ann,", texte)
        self.assertIn('reply "stop"', texte)
        db = self.envoye()
        self.assertEqual(self.recu(db, "No thanks."), "stop")

    def test_mots_de_passe(self):
        (self.dossier / ".env").write_text("BOITE1_EMAIL=a@easy-physio.fr\nBOITE1_MDP=\nBOITE2_EMAIL=b@easy-physio.fr\nBOITE2_MDP=\n", encoding="utf-8")
        saisies = iter([' mot "de" passe#= ', ""])
        e.saisir_mots_de_passe(self.cfg, lambda invite: next(saisies))
        cfg = e.Reglages(self.dossier)
        self.assertEqual(cfg.boites, [{"email": "a@easy-physio.fr", "mdp": ' mot "de" passe#= '}])

    def test_reception_seule(self):
        self.cfg.recevoir = ["moi@exemple.invalid"]
        serveurs, db = e.Essai(), e.ouvrir_base(":memory:")
        partis = []
        serveurs.smtp = lambda boite: type("S", (), {"send_message": lambda s, m: partis.append(m["To"]),
                                                     "quit": lambda s: None})()
        for jour in (0, 0, 1, 2):
            e.ecrire_aux_autres(self.cfg, db, serveurs, LUNDI + dt.timedelta(jour))
        self.assertEqual(partis, ["moi@exemple.invalid"] * 2)
        self.assertEqual(db.execute("select count(*) from chauffe").fetchone()[0], 0)

    def test_chauffe(self):
        boites = {}

        class Poste(e.Essai):
            def smtp(self, boite):
                class S:
                    def send_message(self, msg):
                        # le premier message arrive dans le spam
                        dossier = "Junk" if not boites else "INBOX"
                        boites.setdefault((msg["To"], dossier), []).append(str(msg["Message-ID"]))

                    def quit(self):
                        pass
                return S()

            def imap(self, boite):
                a = boite["email"]

                class M:
                    def list(self):
                        return "OK", [b'(\\Junk) "/" Junk']

                    def create(self, nom):
                        pass

                    def select(self, nom, readonly=False):
                        self.d = nom
                        return "OK", [b""]

                    def uid(self, action, *args):
                        liste = boites.setdefault((a, self.d), [])
                        if action == "search":
                            mid = args[-1].strip('"')
                            return "OK", [str(liste.index(mid) + 1).encode() if mid in liste else b""]
                        if action == "copy":
                            boites.setdefault((a, args[1]), []).append(liste[int(args[0]) - 1])
                            self.a_supprimer = int(args[0]) - 1
                        return "OK", [b""]

                    def expunge(self):
                        boites[(a, self.d)].pop(self.a_supprimer)

                    def logout(self):
                        pass
                return M()

        db = e.ouvrir_base(":memory:")
        poste = Poste()
        for jour in range(5):
            for minutes in range(9 * 60, 19 * 60, 5):
                t = LUNDI.replace(hour=minutes // 60, minute=minutes % 60) + dt.timedelta(jour)
                e.chauffer(self.cfg, db, poste, t)
        total, spam = db.execute("select count(*), sum(spam) from chauffe").fetchone()
        self.assertGreater(total, 10)
        self.assertEqual(spam, 1)
        self.assertTrue(boites[("b@easy-physio.fr", "Chauffe")])
        self.assertLessEqual(max(r[0] for r in db.execute("select count(*) from chauffe where reponse=0 group by de, jour")), 10)

    def test_lancement_auto(self):
        demande = self.dossier / "data" / "LANCEMENT_AUTO"
        actif = self.dossier / "data" / "ACTIF"
        serveurs = e.Essai()
        self.cfg.resume_a = "resume@exemple.invalid"
        for boite in self.cfg.boites:
            boite["mdp"] = "x"
        for messages, spam, attendu in ((40, 0, True), (40, 1, False), (5, 0, False)):
            db = e.ouvrir_base(":memory:")
            demande.write_text("2027-01-05\n")
            actif.unlink(missing_ok=True)
            for i in range(messages):
                db.execute("insert into chauffe(message_id,de,vers,sujet,jour,spam) values(?,?,?,?,?,?)",
                           (str(i), "a", "b", "s", "2027-01-04", int(i < spam)))
            e.lancement_auto(self.cfg, db, serveurs, dt.datetime(2027, 1, 4, 9, tzinfo=e.PARIS))
            self.assertTrue(demande.exists())  # trop tôt
            e.lancement_auto(self.cfg, db, serveurs, dt.datetime(2027, 1, 5, 9, tzinfo=e.PARIS))
            self.assertFalse(demande.exists())
            self.assertEqual(actif.exists(), attendu)

    def test_variantes(self):
        a = e.varier("{Bonjour|Salut} {prenom}", "x@y.fr")
        self.assertIn(a, ("Bonjour {prenom}", "Salut {prenom}"))
        self.assertEqual(a, e.varier("{Bonjour|Salut} {prenom}", "x@y.fr"))

    def test_boite_illisible_nenvoie_rien(self):
        class SansLecture(e.Essai):
            def imap(self, boite):
                raise OSError
        serveurs = SansLecture()
        db = e.ouvrir_base(":memory:")
        for heure in range(9, 17):
            e.tour(self.cfg, db, serveurs, LUNDI.replace(hour=heure), pause=lambda: None)
        self.assertEqual(serveurs.partis, [])


if __name__ == "__main__":
    unittest.main()
