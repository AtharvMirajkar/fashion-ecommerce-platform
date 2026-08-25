'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Search, UserRound, Heart, ShoppingBag, Menu, X, ChevronDown, ArrowRight, Instagram, Facebook, MessageCircle, Truck, RotateCcw, LockKeyhole, WalletCards, Headphones, Mail, Phone, Minus, Plus } from 'lucide-react';
import { Product, money } from '../lib-products';
import { useStore } from './store';
import { brand } from '../lib-brand';

export function Logo(){return <Link href="/" className="logo" aria-label={`${brand.name} home`}><strong>{brand.shortName}</strong><span>{brand.descriptor}</span></Link>}

export function SafeImage({src,alt,className,priority=false}:{src:string;alt:string;className?:string;priority?:boolean}){
  const [source,setSource]=useState(src);
  useEffect(()=>setSource(src),[src]);
  return <img src={source} alt={alt} className={className} loading={priority?'eager':'lazy'} decoding="async" onError={()=>{if(source!=='/images/fallback-fashion.svg')setSource('/images/fallback-fashion.svg')}}/>;
}

export function Announcement(){return <div className="announcement"><span>Free Shipping on Orders Above {`₹${brand.freeShippingThreshold}`}</span><div><Link href="/track-order">Track Order</Link><Link href="/contact">Store Locator</Link><Link href="/faq">Help & Support</Link></div></div>}

export function Header(){
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const {cartCount,wishlist}=useStore();
  useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>8);onScroll();window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[]);
  const nav=[['Shop','/shop'],['Women','/women'],['Men','/men'],['Boys','/boys'],['Collections','/collections'],['About Us','/about'],['Contact','/contact']];
  return <><div className={scrolled?'site-header fixed scrolled':'site-header fixed'}><Announcement/><header className="header"><div className="header-inner"><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button><Logo/><nav className={open?'nav open':'nav'}><Link onClick={()=>setOpen(false)} href="/">Home</Link>{nav.map(([n,u])=><Link onClick={()=>setOpen(false)} key={n} href={u}>{n}{['Shop','Women','Men','Collections'].includes(n)&&<ChevronDown size={13}/>}</Link>)}</nav><div className="actions"><Link href="/search" aria-label="Search"><Search/></Link><Link href="/account" aria-label="Account"><UserRound/></Link><Link href="/wishlist" aria-label={`Wishlist with ${wishlist.length} items`}><Heart/><b className="count-badge">{wishlist.length}</b></Link><Link href="/cart" aria-label={`Cart with ${cartCount} items`}><ShoppingBag/><b className="count-badge">{cartCount}</b></Link></div></div></header></div><div className="site-header-spacer" aria-hidden="true"/></>;
}

export function Footer(){return <><section className="newsletter"><div><p className="eyebrow">{brand.shortName} EDIT</p><h2>Style notes, delivered.</h2><p>Get first access to new collections, private offers and fashion inspiration.</p></div><form onSubmit={e=>{e.preventDefault();alert(`Thank you for subscribing to ${brand.name}.`)}}><input required type="email" placeholder="Your email address" aria-label="Email address"/><button>SUBSCRIBE <ArrowRight size={16}/></button></form></section><footer><div className="footer-inner container"><div><Logo/><p>Contemporary Indian fashion made for confident everyday living.</p><div className="socials"><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="Facebook"><Facebook/></a><a href="https://wa.me/919000000000" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a></div></div><div><h4>Shop</h4><Link href="/women">Women</Link><Link href="/men">Men</Link><Link href="/shop?sort=new">New Arrivals</Link><Link href="/shop?sort=featured">Best Sellers</Link></div><div><h4>Help</h4><Link href="/contact">Contact Us</Link><Link href="/shipping-returns">Shipping & Returns</Link><Link href="/track-order">Track Order</Link><Link href="/faq">FAQs</Link></div><div><h4>Company</h4><Link href="/about">About Us</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms</Link><Link href="/refund-policy">Refund Policy</Link></div></div><div className="copyright container">© {brand.year} {brand.name}. All rights reserved.<span>Made for modern Indian wardrobes.</span></div></footer></>}
export function SiteShell({children}:{children:React.ReactNode}){return <><Header/>{children}<Footer/></>}
export function PageHero({eyebrow,title,description}:{eyebrow?:string,title:string,description?:string}){return <section className="page-hero"><div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description&&<p>{description}</p>}</div></section>}

export function ProductCard({product}:{product:Product}){
  const {addToCart,toggleWishlist,isWishlisted}=useStore();
  const liked=isWishlisted(product.id);
  const [added,setAdded]=useState(false);
  const quickAdd=()=>{addToCart(product,1,product.sizes[0],product.colors[0]);setAdded(true);window.setTimeout(()=>setAdded(false),1200)};
  return <article className="product-card">
    <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`}><div className="product-image-wrap"><SafeImage src={product.image} alt={product.name} className="product-image"/><span className="badge">{product.badge||'NEW'}</span><span className="view-product">VIEW PRODUCT <ArrowRight size={13}/></span></div></Link>
    <button className={liked?'heart liked':'heart'} onClick={()=>toggleWishlist(product.id)} aria-label={liked?'Remove from wishlist':'Add to wishlist'}><Heart size={18} fill={liked?'currentColor':'none'}/></button>
    <button className={added?'quick-add added':'quick-add'} onClick={quickAdd} aria-label={`Add ${product.name} to bag`}>{added?'ADDED ✓':'ADD TO BAG'}<ShoppingBag size={14}/></button>
    <div className="product-info"><Link href={`/product/${product.slug}`}><h3>{product.name}</h3></Link><div className="price">{money(product.price)} {product.compareAt&&<del>{money(product.compareAt)}</del>}</div><div className="rating"><span>★★★★★</span><small>{product.rating} ({product.reviews})</small></div></div>
  </article>;
}
export function ProductGrid({products}:{products:Product[]}){return products.length?<div className="products">{products.map(p=><ProductCard product={p} key={p.id}/>)}</div>:<div className="no-results"><h3>No pieces found</h3><p>Try a different search or explore the full collection.</p><Link href="/shop" className="btn dark">VIEW ALL PRODUCTS <ArrowRight size={16}/></Link></div>}
export function Benefits(){const items=[[Truck,'Free Shipping',`On orders above ₹${brand.freeShippingThreshold}`],[RotateCcw,'Easy Returns','Within 7 days'],[LockKeyhole,'Secure Payments','100% secure checkout'],[WalletCards,'Cash on Delivery','Available'],[Headphones,'24/7 Support','We are here to help']];return <section className="benefits"><div className="benefits-inner container">{items.map(([I,title,desc])=>{const Icon=I as any;return <div className="benefit" key={String(title)}><Icon/><div><strong>{String(title)}</strong><span>{String(desc)}</span></div></div>})}</div></section>}
export function EmptyState({title,description,button='CONTINUE SHOPPING',href='/shop'}:{title:string,description:string,button?:string,href?:string}){return <div className="empty-state"><div><div className="empty-icon"><ShoppingBag/></div><h2>{title}</h2><p>{description}</p><Link href={href} className="btn dark">{button}<ArrowRight size={16}/></Link></div></div>}

export function QtyControl({value,onChange,max=99}:{value:number;onChange:(value:number)=>void;max?:number}){return <div className="qty" aria-label="Quantity"><button type="button" onClick={()=>onChange(Math.max(1,value-1))} aria-label="Decrease quantity"><Minus size={13}/></button><span>{value}</span><button type="button" onClick={()=>onChange(Math.min(max,value+1))} aria-label="Increase quantity"><Plus size={13}/></button></div>}
