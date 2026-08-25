import Link from 'next/link';
import { products } from '../../lib-products';
import { SiteShell, PageHero, ProductGrid } from '../components';
export default function Women(){const list=products.filter(p=>p.gender==='Women');return <SiteShell><PageHero eyebrow="WOMEN" title="Modern Indian Womenswear" description="Graceful kurtis and contemporary silhouettes designed for everyday confidence."/><main className="container collection-page"><div className="collection-intro"><div><h2>Women’s Collection</h2><p>From effortless kurtis to polished occasion pieces, discover versatile styles made to live in.</p></div><Link href="/shop">Shop all women →</Link></div><ProductGrid products={list}/></main></SiteShell>}
