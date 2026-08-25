import './globals.css';
import type { Metadata } from 'next';
import { StoreProvider } from './store';
import { brand } from '../lib-brand';

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: brand.seoDescription,
  applicationName: brand.name,
  keywords: brand.seoKeywords,
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: brand.name,
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.seoDescription,
    images: [{ url: '/images/hero-reference.png', width: 1600, height: 1000, alt: `${brand.name} fashion` }],
  },
  twitter: { card: 'summary_large_image', title: brand.name, description: brand.seoDescription, images: ['/images/hero-reference.png'] },
  icons: { icon: '/images/fallback-fashion.svg' },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  const organization = { '@context':'https://schema.org', '@type':'Organization', name:brand.name, url:brand.siteUrl, email:brand.supportEmail, telephone:brand.phone };
  const website = { '@context':'https://schema.org', '@type':'WebSite', name:brand.name, url:brand.siteUrl, potentialAction:{'@type':'SearchAction', target:`${brand.siteUrl}/search?q={search_term_string}`, 'query-input':'required name=search_term_string'} };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(website)}}/><StoreProvider>{children}</StoreProvider></body></html>
}
