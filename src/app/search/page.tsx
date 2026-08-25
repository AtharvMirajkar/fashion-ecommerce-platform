'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { products } from '../../lib-products';
import { SiteShell, ProductGrid } from '../components';
export default function SearchPage(){const [q,setQ]=useState('');const list=products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())||p.category.toLowerCase().includes(q.toLowerCase()));return <SiteShell><main className="container search-page"><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h1>Search</h1><div className="big-search"><Search/><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Search kurtis, shirts, collections..."/></div><p className="result-row">{q?`${list.length} results for “${q}”`:'Explore our collection'}</p><ProductGrid products={list}/></main></SiteShell>}
