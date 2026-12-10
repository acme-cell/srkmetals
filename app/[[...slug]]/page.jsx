import {notFound} from 'next/navigation';
import originalSEO from '../../lib/original-seo.json';
import CapturedPage,{sourceForPath} from '../../components/CapturedPage';
import {resolveRoute,allRoutes} from '../../lib/catalog';
import {HomePage,CategoryPage,DetailPage,AboutPage,CapacityPage,ContactPage,CalculatorPage,BlogListPage,ArticlePage,FastenerPage,FastenerCategoryPage} from '../../components/Pages';
export function generateStaticParams(){return allRoutes().filter(s=>s!=='/').map(s=>({slug:s.split('/').filter(Boolean)}))}
// Preserve original titles, descriptions and canonical URLs as captured in page HTML.
// The development site remains noindexed until site ownership is verified.
export async function generateMetadata({params}) {
  const {slug=[]}=await params;
  const route=resolveRoute(slug);
  const path='/' + slug.join('/');
  const key=path.replace(/\/$/,'') || '/';
  const source=originalSEO[key];
  if (!source) {
    return {
      title:{absolute:route.title},
      description:`${route.title} — SRK Metals industrial mesh products and technical information.`,
      robots:{index:false,follow:false},
    };
  }
  const tags={
    title:{absolute:source.title},
    alternates:{canonical:source.canonical},
    robots:{index:false,follow:false},
  };
  if(source.description) tags.description=source.description;
  else tags.description=''; // No description existed in the capture; don't invent one.
  if(source.keywords) tags.keywords=source.keywords;
  if(source.openGraphTitle || source.openGraphDescription || source.openGraphImage) {
    tags.openGraph={};
    if(source.openGraphTitle)tags.openGraph.title=source.openGraphTitle;
    if(source.openGraphDescription)tags.openGraph.description=source.openGraphDescription;
    if(source.openGraphImage && /^https?:\/\//i.test(source.openGraphImage))tags.openGraph.images=[source.openGraphImage];
  }
  return tags;
}
export default async function SitePage({params}){const {slug=[]}=await params;const r=resolveRoute(slug);const urlPath='/'+slug.join('/');const source=sourceForPath(urlPath);if(source?.content && ['product','article','fastener','fastenerCategory'].includes(r.type)){const group=r.group||null;const title=r.article?.title||r.item?.name||r.product?.name||r.category?.name||r.title;return <CapturedPage path={urlPath} title={title} group={group} kind={r.type==='article'?'article':'product'} date={r.article?.date}/>;}switch(r.type){case 'home':return <HomePage/>;case 'category':return <CategoryPage group={r.group}/>;case 'product':return <DetailPage item={r.item} group={r.group}/>;case 'about':return <AboutPage/>;case 'capacity':return <CapacityPage/>;case 'contact':return <ContactPage/>;case 'calculator':return <CalculatorPage/>;case 'blogList':return <BlogListPage page={r.page}/>;case 'article':return <ArticlePage article={r.article}/>;case 'fastenerCategory':return <FastenerCategoryPage category={r.category}/>;case 'fastener':return <FastenerPage product={r.product}/>;default:notFound()}}
