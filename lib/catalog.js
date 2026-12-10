import data from './site-data.json';
import routeOverrides from './route-overrides.json';
import guides from './article-guides.json';
export const slugify = s => s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const groups=data.productGroups.map(g=>({...g,href:'/'+g.url,items:g.items.map(name=>({name,href:'/'+(routeOverrides[name]||((name==='Spare Parts'?'spare-parts':slugify(name))+'.php'))}))}));
export const industries=data.industries;
export const articles=data.blogArticles.map((a,i)=>({...a,href:'/blog/'+a.slug+'/',date:'',category:guides[a.slug]?.category||detectCategory(a.title),guide:guides[a.slug]}));
export function detectCategory(s){let x=s.toLowerCase();return x.includes('shade')?'Shade Net':x.includes('chain link')||x.includes('fenc')?'Chain Link Fence':x.includes('aggregate')||x.includes('screening')?'Aggregate Screen':x.includes('knit')||x.includes('demister')?'Knitted Mesh':x.includes('weld')?'Welded Mesh':'Wire Mesh'}
export const listingPages=data.blogListingPages;
export const fastenerCategories=['Bolts','Nuts','Washer','Screw','Hook & Eye Products','Rivets, Pin & Inserts','Heavy Load Attachments'];
export const fastenerProducts=[{name:'DIN 763 Chain Long Link',category:'Hook & Eye Products',description:'Durable long link chains for commercial and industrial connection applications.'},{name:'DIN 580 Lifting Eye Bolt',category:'Hook & Eye Products',description:'Industrial eye bolt for engineered load connection systems.'},{name:'DIN 582 Lifting Eye Nut',category:'Hook & Eye Products',description:'Metal eye nut for use in designed lifting and anchoring assemblies.'},{name:'Chemical Anchor Bolt',category:'Heavy Load Attachments',description:'Corrosion resistant fixing solution for concrete and masonry projects.'},{name:'Rawl Bolt',category:'Heavy Load Attachments',description:'Expansion fastener for construction and engineering projects.'},{name:'Anchor Bolt',category:'Heavy Load Attachments',description:'Anchor bolt for foundation and structural fixing systems.'},{name:'Hex Bolt',category:'Bolts',description:'Metric hexagon bolt in multiple industry grades.'},{name:'Hex Nut',category:'Nuts',description:'Hexagonal industrial nut for mechanical assemblies.'},{name:'Plain Washer',category:'Washer',description:'Flat washers for load distribution in bolted joints.'},{name:'Socket Head Cap Screw',category:'Screw',description:'Precision screw for industrial and machine assemblies.'},{name:'Blind Rivet',category:'Rivets, Pin & Inserts',description:'Mechanical fastening component for sheet assemblies.'}].map(p=>({...p,href:'/fasteners/'+slugify(p.category)+'/'+slugify(p.name)}));
export const fastenerCategoryPages=fastenerCategories.map(name=>({name,href:'/fasteners/'+({'Hook & Eye Products':'hook-eye-products','Rivets, Pin & Inserts':'rivets-pin-inserts'}[name]||slugify(name))}));
export const generalPages=[{name:'Home',href:'/'},{name:'About Us',href:'/about.php'},{name:'Our Capacity',href:'/our-capacity.php'},{name:'Contact Us',href:'/contact.php'},{name:'Welded Wire Mesh Weight Calculator',href:'/welded-wire-mesh-weight-calculator.php'},{name:'Blog',href:'/blog/'}];
export const allItems=[...generalPages,...groups.flatMap(g=>[{name:g.name,href:g.href},...g.items]),...fastenerCategoryPages,...fastenerProducts,...articles.map(a=>({name:a.title,href:a.href}))];
export const relatedFor=(category)=>groups.find(g=>g.name===category);
export function resolveRoute(parts=[]){const path=parts.map(decodeURIComponent).join('/').replace(/\/$/,'');
 if(!path||path==='index.html')return {type:'home',title:'Wire Mesh Manufacturer & Supplier in UAE'};
 if(['fasterners.php'].includes(path))return {type:'category',group:groups.find(g=>g.name==='Fasteners'),title:'Fasteners'};
 if(['about','about.php'].includes(path))return {type:'about',title:'About SRK Metals'};
 if(['our-capacity','our-capacity.php'].includes(path))return {type:'capacity',title:'Manufacturing Capacity'};
 if(['contact','contact.php'].includes(path))return {type:'contact',title:'Contact SRK Metals'};
 if(['calculator','calculator.html','welded-wire-mesh-weight-calculator.php','weight-calculator'].includes(path))return {type:'calculator',title:'Welded Wire Mesh Weight Calculator'};
 if(['blog','blog/index.html'].includes(path))return {type:'blogList',page:1,title:'Blog & Insights'};
 const pageMatch=path.match(/^blog\/page\/([1-9][0-9]*)(?:\/index\.html)?$/);if(pageMatch&&Number(pageMatch[1])<=4)return {type:'blogList',page:Number(pageMatch[1]),title:'Blog & Insights'};
 const art=articles.find(a=>['blog/'+a.slug,'blog/'+a.slug+'.html',a.url?.replace(/^\//,'')].includes(path));if(art)return {type:'article',article:art,title:art.title};
 const grp=groups.find(g=>g.href.slice(1)===path||slugify(g.name)===path);if(grp)return {type:'category',group:grp,title:grp.name};
 const sub=groups.flatMap(g=>g.items.map(item=>({group:g,item}))).find(({item})=>item.href.slice(1)===path||slugify(item.name)===path);if(sub)return {type:'product',...sub,title:sub.item.name};
 const fastCategory=fastenerCategoryPages.find(p=>p.href.slice(1)===path);if(fastCategory)return {type:'fastenerCategory',category:fastCategory,title:fastCategory.name};
 const fast=fastenerProducts.find(p=>p.href.slice(1)===path);if(fast)return {type:'fastener',product:fast,title:fast.name};
 return {type:'notFound',title:'Page Not Found'};}
export function allRoutes(){return [...new Set(['/',...generalPages.map(p=>p.href),...groups.flatMap(g=>[g.href,...g.items.map(p=>p.href)]),...articles.map(a=>a.href),...fastenerCategoryPages.map(p=>p.href),...fastenerProducts.map(p=>p.href),'/fasterners.php','/blog/page/2/','/blog/page/3/','/blog/page/4/'])]}
