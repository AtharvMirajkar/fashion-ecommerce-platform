import Link from 'next/link';
import { SiteShell, PageHero, SafeImage } from '../components';
import { brand } from '../../lib-brand';
const cols=[['Everyday Edit','Soft silhouettes, easy layers and pieces you will reach for every morning.','/women','/images/women-kurti.svg'],['The Work Edit','Polished shirts and elevated essentials for modern workdays.','/men','/images/men-formal.svg'],['Weekend Stories','Relaxed looks for coffee runs, celebrations and slow Sundays.','/shop','/images/women-ethnic.svg']];
export default function Collections(){return <SiteShell><PageHero eyebrow="COLLECTIONS" title="Curated Stories" description="Explore seasonal edits built around the way modern wardrobes actually move."/><main className="container editorial-grid">{cols.map(c=><Link href={c[2]} className="editorial-card" key={c[0]}><SafeImage src={c[3]} alt={c[0]}/><div><p>{brand.shortName} EDIT</p><h2>{c[0]}</h2><span>{c[1]}</span><b>EXPLORE <span>→</span></b></div></Link>)}</main></SiteShell>}
