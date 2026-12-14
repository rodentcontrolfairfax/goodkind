import Link from 'next/link'
import type { ReactNode } from 'react'
export function SiteShell({children}:{children:ReactNode}){
 return <main className="storefront">
  <div className="affiliate-strip">Korean skincare finds for USA routines <span aria-hidden="true">·</span> Some links may earn us a small commission</div>
  <header className="store-header">
   <Link className="wordmark" href="/" aria-label="Goodkind home"><span className="wordmark-mark">g.</span><span>goodkind<span className="wordmark-dot">.</span></span></Link>
   <nav className="store-nav" aria-label="Main navigation"><Link href="/#shop">Shop the edit</Link><Link href="/guides">Guides</Link><Link href="/guides/glass-skin-routine">Glass skin routine</Link></nav>
  </header>
  {children}
  <footer className="store-footer"><Link className="wordmark" href="/"><span className="wordmark-mark">g.</span><span>goodkind<span className="wordmark-dot">.</span></span></Link><p>Korean glass skin finds for USA shoppers.</p><p className="disclosure">As an Amazon Associate I earn from qualifying purchases.</p><nav className="footer-links"><Link href="/guides">Guides</Link><Link href="/shop-by-skin-type">Shop by Skin Type</Link><Link href="/how-we-choose">How We Choose</Link><Link href="/faq">FAQ</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/affiliate-disclosure">Affiliate Disclosure</Link><Link href="/terms">Terms</Link></nav><span className="footer-year">© 2026 GOODKIND</span></footer>
 </main>
}
export function ProductCard({p}:{p:any}){
 return <article className="product-card">
  <Link className="product-image" href={`/products/${p.slug}`} aria-label={`View ${p.name}`}><img width={800} height={800} src={p.image} alt={`${p.name} — ${p.keyword}`} loading="lazy"/>{p.featured&&<span className="product-tag">GOODKIND PICK</span>}</Link>
  <div className="product-meta"><span>{p.category}</span><span>Check Amazon Price</span></div>
  <h3>{p.name}</h3><p>{p.description}</p>
  <Link className="product-link" href={`/products/${p.slug}`}>View Product →</Link>
 </article>
}
