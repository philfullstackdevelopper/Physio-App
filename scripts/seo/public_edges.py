"""Garde les liens entre pages publiques (retire l'espace privé montré par la démo)."""
import csv,re,sys
r=list(csv.reader(open(sys.argv[1],encoding="utf-8")))
csv.writer(open(sys.argv[2],"w",newline="",encoding="utf-8")).writerows(x for x in r if not re.match(r"/(dashboard|patient)(/|$)",x[1]))
