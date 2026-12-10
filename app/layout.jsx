import './globals.css';
import originalSEO from '../lib/original-seo.json';
import {Header,Footer} from '../components/Shell';
export const metadata={title:{default:originalSEO['/']?.title||'SRK Metals',template:'%s | SRK Metals'},description:originalSEO['/']?.description||'',robots:{index:false,follow:false},metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000')};
export default function RootLayout({children}){return <html lang="en"><body><a className="skip-link" href="#content">Skip to content</a><Header/><main id="content">{children}</main><Footer/></body></html>}
