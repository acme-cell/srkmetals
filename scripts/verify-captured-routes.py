#!/usr/bin/env python3
"""Checks source capture URL coverage without reproducing source content."""
import csv, json, re
from pathlib import Path
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'lib/site-data.json').read_text())
fixes=json.loads((root/'lib/route-overrides.json').read_text())
def slug(s):
    return re.sub(r'^-|-$','',re.sub(r'[^a-z0-9]+','-',s.lower().replace('&','and')))
routes={'/','/about.php','/contact.php','/our-capacity.php','/welded-wire-mesh-weight-calculator.php','/blog/','/fasterners.php'}
for group in data['productGroups']:
    routes.add('/'+group['url'])
    for name in group['items']:
        if group['name']=='Fasteners':
            routes.add('/fasteners/'+{'Hook & Eye Products':'hook-eye-products','Rivets, Pin & Inserts':'rivets-pin-inserts'}.get(name,slug(name)))
        else: routes.add('/'+fixes.get(name,slug(name)+'.php'))
for page in range(2,5):routes.add('/blog/page/'+str(page)+'/')
for article in data['blogArticles']:routes.add('/blog/'+article['slug']+'/')
missing=[]
rows=list(csv.DictReader((root/'audit/captured-pages.csv').open()))
for row in rows:
    path=row['url'].replace('https://www.srkmetals.com','').replace('https://srkmetals.com','') or '/'
    if path not in routes:missing.append(path)
print(f'Coverage: {len(rows)-len(missing)}/{len(rows)} captured canonical URLs mapped')
if missing:
    print('Missing:',*missing,sep='\n - ')
    raise SystemExit(1)
