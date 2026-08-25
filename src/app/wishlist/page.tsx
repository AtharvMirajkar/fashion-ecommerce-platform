'use client';
import { Heart } from 'lucide-react';
import { SiteShell, EmptyState, ProductGrid } from '../components';
import { products } from '../../lib-products';
import { useStore } from '../store';
export default function Wishlist(){const {wishlist}=useStore();const saved=products.filter(p=>wishlist.includes(p.id));return <SiteShell><main className="container account-page"><div className="account-title"><p className="eyebrow">SAVED FOR LATER</p><h1>Wishlist</h1><p>{saved.length ? `${saved.length} ${saved.length===1?'piece':'pieces'} you want to remember.` : 'Your favourite pieces, all in one place.'}</p></div>{saved.length?<ProductGrid products={saved}/>:<EmptyState title="Your wishlist is waiting" description="Tap the heart on any piece you love and it will stay here for later." button="EXPLORE THE COLLECTION"/>}</main></SiteShell>}
