import fs from 'node:fs';
import assert from 'node:assert/strict';
const j=JSON.parse(fs.readFileSync('lib/site-data.json','utf8'));
const titles=new Set();
const entries=[];
for(const g of j.productGroups){assert(g.url);entries.push(g.url);for(const s of g.items){titles.add(s)}}
assert(j.blogArticles.length>=30,'Expect a full blog directory');
assert(j.blogListingPages.length===4,'Expect four blog listing pages');
for(const p of j.blogArticles){assert(p.slug&&p.title);entries.push('blog/'+p.slug+'/')}
for(const s of entries){assert(typeof s==='string'&&s.length>2)}
console.log(`PASS: ${j.productGroups.length} categories; ${titles.size} named product subcategories; ${j.blogArticles.length} article records; ${j.blogListingPages.length} blog listing pages; ${entries.length} checked route records.`);
