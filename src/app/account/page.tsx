'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, LogOut } from 'lucide-react';
import { SiteShell } from '../components';
import { brand } from '../../lib-brand';
import { useRouter } from 'next/navigation';
export default function Account(){const router=useRouter();const [user,setUser]=useState<{first?:string;last?:string;email?:string}>({});useEffect(()=>{try{const raw=localStorage.getItem('vanza-customer');if(raw)setUser(JSON.parse(raw))}catch{}},[]);const logout=()=>{localStorage.removeItem('vanza-customer-session');localStorage.removeItem('vanza-customer');router.push('/login')};return <SiteShell><main className="container account-page"><div className="account-title"><p className="eyebrow">MY {brand.shortName}</p><h1>{user.first?`Welcome, ${user.first}`:'Welcome back'}</h1><p>{user.email||'Manage your profile, addresses, wishlist and orders.'}</p></div><div className="account-grid"><Link href="/orders"><h3>Orders <ArrowRight size={16}/></h3><p>Track purchases and view order history.</p></Link><Link href="/wishlist"><h3>Wishlist <ArrowRight size={16}/></h3><p>Save the pieces you love.</p></Link><Link href="/account"><h3>Profile <ArrowRight size={16}/></h3><p>Update your personal information.</p></Link><Link href="/account"><h3>Addresses <ArrowRight size={16}/></h3><p>Manage delivery addresses.</p></Link></div><button type="button" className="account-signout" onClick={logout}><LogOut size={15}/> Sign out</button></main></SiteShell>}
