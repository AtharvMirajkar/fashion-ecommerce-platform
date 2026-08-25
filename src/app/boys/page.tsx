import { products } from '../../lib-products';
import { SiteShell, ProductGrid, PageHero } from '../components';
export default function Boys(){return <SiteShell><PageHero eyebrow="BOYS" title="Festive & Everyday" description="Smart shirts and traditional styles for the next generation."/><main className="container shop-main"><ProductGrid products={products.filter(p=>p.gender==='Boys')}/></main></SiteShell>}
