import sys,json,csv,re,importlib.util
from collections import defaultdict
sp=importlib.util.spec_from_file_location("p","playbook/saas-seo-agent-playbook/skills/seo-pyramid-link-architecture/scripts/pagerank_sim.py");m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
n,o,b,a=m.load_graph(sys.argv[1]);pr=m.pagerank(n,o,"/")
r=sorted(pr,key=lambda x:-pr[x])
for i,u in enumerate(r[:75],1): print(f"{i:3d} {pr[u]*100:6.3f} body={b[u]:3d} all={a[u]:3d} {u}")
print("ORPH",[u for u in n if a[u]==0])
for u in ["/guides/comparatif-logiciel-exercices-kine","/guides/logiciel-exercices-kine-gratuit","/guides/alternative-physitrack","/en/guides/physitrack-alternative","/tarifs","/fonctionnalites"]: print(r.index(u)+1,u)
