import Link from 'next/link';
import { products } from '../../lib-products';
import { SiteShell, PageHero, ProductGrid } from '../components';
export default function Men(){const list=products.filter(p=>p.gender==='Men');return <SiteShell><PageHero eyebrow="MEN" title="Refined Menswear" description="Premium shirts and wardrobe essentials with a clean, effortless point of view."/><main className="container collection-page"><div className="collection-intro"><div><h2>Men’s Collection</h2><p>Everyday tailoring, breathable fabrics and modern fits built for repeat wear.</p></div><Link href="/shop">Shop all men →</Link></div><ProductGrid products={list}/></main></SiteShell>}
