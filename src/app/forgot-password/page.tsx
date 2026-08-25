'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SiteShell } from '../components';
import { brand } from '../../lib-brand';
export default function ForgotPassword(){const [email,setEmail]=useState('');const [sent,setSent]=useState(false);return <SiteShell><main className="auth-page"><div className="auth-card">{sent?<><p className="eyebrow">CHECK YOUR INBOX</p><h1>Reset link requested.</h1><p>For this frontend demo, we've prepared the password-reset state for <strong>{email}</strong>.</p><div className="success-inline"><CheckCircle2/> Reset email state created</div><Link href="/login" className="btn dark full">BACK TO SIGN IN</Link></>:<><p className="eyebrow">ACCOUNT RECOVERY</p><h1>Forgot your password?</h1><p>Enter your email and we'll prepare a reset link for your {brand.shortName} account.</p><form onSubmit={e=>{e.preventDefault();if(email)setSent(true)}}><label>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><button className="btn dark full" type="submit">SEND RESET LINK <ArrowRight size={16}/></button></form><div className="auth-switch"><Link href="/login">← Back to sign in</Link></div></>}</div></main></SiteShell>}
