'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Check, ShieldCheck, Truck, CreditCard, MapPin, PackageCheck, Copy, ArrowRight } from 'lucide-react';
import { SiteShell, SafeImage, EmptyState } from '../components';
import { money } from '../../lib-products';
import { useStore } from '../store';
import { brand } from '../../lib-brand';

export default function Checkout(){
  const {cart,subtotal,clearCart}=useStore();
  const [placed,setPlaced]=useState(false);
  const [payment,setPayment]=useState('online');
  const [orderId,setOrderId]=useState('');
  const [copied,setCopied]=useState(false);
  const shipping=subtotal>=brand.freeShippingThreshold?0:99;
  const total=subtotal+shipping;
  const estimated=useMemo(()=>shipping===0?'3–5 business days':'4–7 business days',[shipping]);

  if(placed)return <SiteShell><main className="success-page"><div className="success-card">
    <div className="success-icon"><Check size={32}/></div>
    <p className="eyebrow">ORDER CONFIRMED</p>
    <h1>Thank you for choosing {brand.name}.</h1>
    <p className="success-lead">Your order is confirmed. We’ve saved your order details and will keep you updated as it moves toward delivery.</p>
    <div className="success-order"><span>Order number</span><strong>{orderId}</strong><button onClick={async()=>{await navigator.clipboard?.writeText(orderId);setCopied(true);setTimeout(()=>setCopied(false),1200)}}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?'Copied':'Copy'}</button></div>
    <div className="success-grid">
      <div><PackageCheck/><span><b>Order placed</b>Confirmation sent to your email</span></div>
      <div><Truck/><span><b>Estimated delivery</b>{estimated}</span></div>
      <div><CreditCard/><span><b>Payment</b>{payment==='cod'?'Cash on Delivery':'Online payment demo'}</span></div>
      <div><MapPin/><span><b>Next step</b>Track your order from your account</span></div>
    </div>
    <div className="success-actions"><Link href="/orders" className="btn dark">VIEW MY ORDER <ArrowRight size={16}/></Link><Link href="/shop" className="btn light">CONTINUE SHOPPING</Link></div>
    <p className="success-note"><ShieldCheck size={15}/> This frontend demo does not process real payments yet. Payment gateway integration will be added in the backend phase.</p>
  </div></main></SiteShell>;

  if(!cart.length)return <SiteShell><main className="container"><EmptyState title="Nothing to checkout" description="Add at least one piece to your bag before checking out."/></main></SiteShell>;

  const placeOrder=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();setOrderId(`VNZ-${Math.floor(100000+Math.random()*900000)}`);setPlaced(true);clearCart();window.scrollTo({top:0,behavior:'smooth'})};
  return <SiteShell><main className="container checkout">
    <div className="checkout-head"><div><p className="eyebrow">{brand.shortName} CHECKOUT</p><h1>Complete your order</h1><p>Secure, simple checkout with delivery updates at every step.</p></div><Link href="/cart">← Back to bag</Link></div>
    <div className="checkout-steps"><span className="active"><b>1</b>Information</span><i/><span><b>2</b>Payment</span><i/><span><b>3</b>Confirmation</span></div>
    <div className="checkout-grid">
      <form className="checkout-form" onSubmit={placeOrder}>
        <section><div className="form-section-title"><span>01</span><div><h2>Contact information</h2><p>We’ll use this to send your order confirmation.</p></div></div><label>Email address<input required type="email" autoComplete="email" placeholder="you@example.com"/></label><label className="check"><input type="checkbox"/> Email me with news and offers</label></section>
        <section><div className="form-section-title"><span>02</span><div><h2>Delivery address</h2><p>Where should we deliver your order?</p></div></div><div className="two"><label>First name<input required autoComplete="given-name" placeholder="First name"/></label><label>Last name<input required autoComplete="family-name" placeholder="Last name"/></label></div><label>Address<input required autoComplete="street-address" placeholder="House / Flat / Street address"/></label><div className="two"><label>City<input required autoComplete="address-level2" placeholder="City"/></label><label>State<select required defaultValue=""><option value="" disabled>Select state</option><option>Maharashtra</option><option>Andhra Pradesh</option><option>Karnataka</option><option>Gujarat</option><option>Delhi</option><option>Tamil Nadu</option><option>Other</option></select></label></div><div className="two"><label>PIN code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="6-digit PIN"/></label><label>Phone number<input required inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210"/></label></div></section>
        <section><div className="form-section-title"><span>03</span><div><h2>Payment method</h2><p>Choose how you’d like to pay.</p></div></div><label className={`payment ${payment==='online'?'selected':''}`}><input type="radio" checked={payment==='online'} onChange={()=>setPayment('online')} name="payment"/> <CreditCard/><span><b>Online payment</b><small>Razorpay · UPI · Cards · Net Banking</small></span></label><label className={`payment ${payment==='cod'?'selected':''}`}><input type="radio" checked={payment==='cod'} onChange={()=>setPayment('cod')} name="payment"/> <WalletIcon/><span><b>Cash on Delivery</b><small>Pay when your order arrives</small></span></label></section>
        <button className="btn dark full checkout-submit" type="submit">{payment==='cod'?'PLACE COD ORDER':'CONTINUE TO PAYMENT'} · {money(total)} <ArrowRight size={16}/></button>
        <p className="secure-checkout"><ShieldCheck size={17}/> Your information is protected with secure checkout practices.</p>
      </form>
      <aside className="summary checkout-summary"><div className="summary-title"><h2>Your order</h2><span>{cart.reduce((s,i)=>s+i.quantity,0)} items</span></div>{cart.map(item=><div className="checkout-product" key={`${item.product.id}-${item.size}-${item.color}`}><SafeImage src={item.product.image} alt={item.product.name}/><div><strong>{item.product.name}</strong><span>{item.color} · Size {item.size} · Qty {item.quantity}</span></div><b>{money(item.product.price*item.quantity)}</b></div>)}<div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Shipping</span><b>{shipping===0?'FREE':money(shipping)}</b></div>{subtotal < brand.freeShippingThreshold &&<p className="shipping-hint">Add {money(brand.freeShippingThreshold-subtotal)} more for free shipping.</p>}<div className="summary-total"><span>Total</span><b>{money(total)}</b></div><div className="delivery-card"><Truck size={18}/><span><b>Estimated delivery</b>{estimated}</span></div><div className="secure-note"><ShieldCheck size={15}/> Secure checkout · COD available</div></aside>
    </div>
  </main></SiteShell>
}
function WalletIcon(){return <span className="wallet-icon">₹</span>}
