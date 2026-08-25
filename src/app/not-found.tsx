import Link from 'next/link';
import { SiteShell } from './components';
export default function NotFound(){return <SiteShell><main className="empty-state"><p className="eyebrow">404</p><h2>That page has gone out of style.</h2><p>We could not find the page you were looking for.</p><Link href="/" className="btn dark">BACK TO HOME</Link></main></SiteShell>}
