import Link from 'next/link';
import { SiteShell, SafeImage } from '../components';
import { products, money } from '../../lib-products';
import { brand } from '../../lib-brand';
export default function Orders(){const p=products[0];return <SiteShell><main className="container account-page"><div className="account-title"><p className="eyebrow">MY {brand.shortName}</p><h1>Orders</h1><p>Keep an eye on every order from purchase to delivery.</p></div><div className="order-card"><div className="order-top"><div><b>Order #VNZ-1048</b><span>Placed on 24 Aug 2026</span></div><span className="status">Processing</span></div><div className="order-product"><SafeImage src={p.image} alt={p.name}/><div><h3>{p.name}</h3><p>Size M · Qty 1</p></div><strong>{money(p.price)}</strong></div><div className="order-actions"><Link href="/track-order">Track Order</Link><Link href={`/product/${p.slug}`}>Buy Again</Link></div></div></main></SiteShell>}
