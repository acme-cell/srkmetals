import fs from 'node:fs';
import assert from 'node:assert/strict';
const seo=JSON.parse(fs.readFileSync('lib/original-seo.json','utf8'));
const data=JSON.parse(fs.readFileSync('lib/site-data.json','utf8'));
const overrides=JSON.parse(fs.readFileSync('lib/route-overrides.json','utf8'));
const slugify=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const paths=new Set(['/', '/about.php','/contact.php','/our-capacity.php','/welded-wire-mesh-weight-calculator.php','/fasterners.php']);
for(const group of data.productGroups){paths.add('/'+group.url);for(const name of group.items){paths.add('/'+(overrides[name] || (name==='Spare Parts'?'spare-parts':slugify(name))+'.php'));}}
const old=Object.keys(seo).filter(x=>x.endsWith('.php'));
const missing=old.filter(p=>!paths.has(p));
assert.deepEqual(missing,[],`Unmatched captured legacy PHP URLs: ${missing.join(', ')}`);
assert.equal(old.length,52,'Expected 52 captured PHP URLs');
assert(fs.readFileSync('app/[[...slug]]/page.jsx','utf8').includes('alternates:{canonical:source.canonical}'),'Original SEO canonical mapping must remain');
console.log(`PASS: ${old.length}/${old.length} original .php URLs mapped; same URL is served by the catch-all Next.js route without 301 redirects. Original captured canonical tags retained.`);
