import Link from 'next/link';
import {ArrowRight, CalendarDays} from 'lucide-react';
import captured from '../lib/captured-content.json';
import {articles, groups} from '../lib/catalog';

export function sourceForPath(path){return captured[path]||captured[path.replace(/\/$/,'')]||captured[path.endsWith('/')?path:path+'/']||null}
export function sourceImage(path,fallback){return sourceForPath(path)?.image||fallback}
function Breadcrumb({name,group}){return <nav className="captured-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / {group&&<><Link href={group.href}>{group.name}</Link> / </>}{name}</nav>}
export default function CapturedPage({path,title,group,kind='product',date}) {
 const source=sourceForPath(path);
 if(!source?.content)return null;
 const isArticle=kind==='article';
 const related=isArticle?articles.filter(a=>a.href!==path).slice(0,5):group?.items||[];
 return <>
 <div className="captured-banner"><div className="container"><Breadcrumb name={title} group={group}/><h1>{title}</h1></div></div>
 <section className="section"><div className="container captured-layout">
 <article className="captured-main">
 {source.image&&<img className="captured-featured" src={source.image} alt={title} loading="eager"/>}
 {date&&<p className="captured-date"><CalendarDays size={16}/> {date}</p>}
 <div className="original-page-content" dangerouslySetInnerHTML={{__html:source.content}} />
 <div className="captured-bottom-cta"><h3>Request product information</h3><p>Contact SRK Metals for product specifications, requirements and a quotation.</p><Link href="/contact.php" className="btn btn-dark">Contact Us <ArrowRight size={16}/></Link></div>
 </article>
 <aside className="captured-sidebar"><h3>{isArticle?'More Articles':group?group.name+' Products':'Explore Products'}</h3>
 {related.map(a=><Link key={a.href} href={a.href}>{a.name||a.title} <ArrowRight size={14}/></Link>)}
 <div className="captured-sidebar-cta"><strong>Need assistance?</strong><p>Speak with our sales team about your project.</p><Link href="/contact.php">Request a Quote</Link></div>
 </aside>
 </div></section>
 </>;
}
