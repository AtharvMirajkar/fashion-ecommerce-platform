import { brand } from '../lib-brand';

export function FashionMarquee(){
  const items=['NEW ARRIVALS','PREMIUM INDIAN FASHION','WOMEN · MEN · BOYS',`FREE SHIPPING ABOVE ₹${brand.freeShippingThreshold}`,'EASY 7-DAY RETURNS'];
  const content=[...items,...items];
  return <section className="fashion-marquee" aria-label={`${brand.name} highlights`}><div className="marquee-track">{content.map((item,i)=><span key={`${item}-${i}`}>{item}<b>✦</b></span>)}</div></section>;
}
