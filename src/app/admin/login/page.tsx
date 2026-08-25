'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { brand } from '../../../lib-brand';
import { useRouter } from 'next/navigation';

export default function AdminLogin(){
  const router=useRouter();
  const [email,setEmail]=useState('admin@vanzafashion.com');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  useEffect(()=>{try{if(localStorage.getItem('vanza-admin-session')==='active')router.replace('/admin')}catch{}},[router]);
  const submit=(e:React.FormEvent)=>{e.preventDefault();setError('');if(!email.trim()||password.length<4){setError('Enter a valid email and a password with at least 4 characters.');return}localStorage.setItem('vanza-admin-session','active');localStorage.setItem('vanza-admin-user',JSON.stringify({email}));router.replace('/admin')};
  return <main className="admin-login-page"><div className="admin-login-card"><div className="admin-login-brand"><Link href="/" className="logo"><strong>{brand.shortName}</strong><span>{brand.descriptor}</span></Link><span className="admin-login-label">ADMIN PORTAL</span></div><div className="admin-login-copy"><p className="eyebrow">PRIVATE ACCESS</p><h1>Sign in to your store.</h1><p>Manage products, orders, customers and storefront content from one secure workspace.</p></div><form onSubmit={submit} className="admin-login-form"><label>Email address<input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com" required/></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" required minLength={4}/></label>{error&&<p className="form-error" role="alert">{error}</p>}<button className="btn dark full" type="submit">SIGN IN TO ADMIN <ArrowRight size={16}/></button></form><div className="admin-login-note"><ShieldCheck size={16}/><span>Frontend demo authentication for now. Connect this screen to secure backend auth later.</span></div><Link href="/" className="admin-back-store">← Back to store</Link></div></main>;
}
