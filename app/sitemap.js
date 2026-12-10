import {allRoutes} from '../lib/catalog';
export default function sitemap(){return allRoutes().filter(p=>p!=='/fasteners.php').map(p=>({url:(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000')+p,lastModified:new Date(),changeFrequency:p.startsWith('/blog')?'monthly':'weekly',priority:p==='/'?1:p.startsWith('/blog/')?0.65:0.8}))}
