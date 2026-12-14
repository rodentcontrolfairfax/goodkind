'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Search, Sparkles } from 'lucide-react'
import { useStore } from '@/components/store-context'

import { categories } from '@/lib/products'

export function Storefront() {
  const { products } = useStore()
  const [activeCategory, setActiveCategory] = useState('All finds')
  const [query, setQuery] = useState('')
  const liveProducts = useMemo(() => products.filter((product) => product.status === 'Published'), [products])
  const visibleProducts = useMemo(() => liveProducts.filter((product) => {
    const matchesCategory = activeCategory === 'All finds' || product.category === activeCategory
    const matchesQuery = `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  }), [liveProducts, activeCategory, query])
  const feature = liveProducts.find((product) => product.featured) ?? liveProducts[0]

  return (
    <main className="storefront">
      <div className="affiliate-strip">Korean skincare finds for USA routines <span aria-hidden="true">·</span> Some links may earn us a small commission</div>
      <header className="store-header">
        <Link className="wordmark" href="/" aria-label="Goodkind home"><span className="wordmark-mark">g.</span><span>goodkind<span className="wordmark-dot">.</span></span></Link>
        <nav className="store-nav" aria-label="Main navigation">
          <a href="#shop">Shop the edit</a>
          <a href="/guides">Guides</a>
          <a href="/guides/glass-skin-routine">Glass skin routine</a>
        </nav>
        <div className="header-actions">
          <label className="header-search"><Search size={16} aria-hidden="true"/><span className="sr-only">Search finds</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find something good" /></label>
        </div>
      </header>

      <section className="hero-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14} aria-hidden="true"/> Glass skin & Korean skincare finds</div>
          <h1>Korean skincare routine,<br/><em>already found.</em></h1>
          <p>Dry winter skin, visible pores or dullness? Build a simple Korean skincare routine with researched, picks — toner pads, collagen masks, PDRN serum and barrier creams for USA shoppers, from researched listings.</p>
          <a className="button button-dark" href="#shop">View Products <ArrowRight size={16} aria-hidden="true"/></a>
          <div className="hero-note"><span className="note-star">✳</span><span>Only real, finds we&apos;d send to a friend.</span></div>
        </div>
        <div className="hero-art" aria-label="A selection of Korean skincare finds">
          <div className="hero-image-main"><img width={900} height={900} src="/images/hero-anua-niacinamide.webp" alt="Anua Niacinamide 10 TXA 4 Serum for Korean glass skin routine" /></div>
          <div className="hero-image-small"><img width={900} height={900} loading="lazy" src="/images/hero-medicube-pdrn.webp" alt="Medicube PDRN Pink Peptide Serum for Korean glass skin routine" /></div>
          <div className="hero-sticker"><span>THE</span><strong>glass skin<br/>edit</strong><span>GOODKIND PICKS</span></div>
          <div className="hero-caption">Start with the popular finds <span>↗</span></div>
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div><p className="eyebrow">THE GOODKIND EDIT</p><h2>Worth a closer look<span>.</span></h2></div>
          <p className="section-side-note">Real products, researched order, no dummy finds.</p>
        </div>
        <div className="shop-toolbar">
          <div className="category-tabs" role="group" aria-label="Filter by category">
            {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? 'category-tab active' : 'category-tab'} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <span className="item-count">{visibleProducts.length} handpicked skincare finds</span>
        </div>
        {visibleProducts.length ? <div className="product-grid">
          {visibleProducts.map((product, index) => <article className="product-card" key={product.id}>
            <Link className="product-image" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
              <img width={800} height={800} src={product.image} alt={product.name} loading={index > 1 ? 'lazy' : 'eager'} />
              {product.featured && <span className="product-tag">GOODKIND PICK</span>}
              <span className="product-image-arrow"><ArrowUpRight size={17} aria-hidden="true"/></span>
            </Link>
            <div className="product-meta"><span>{product.category}</span><span>Check Amazon Price</span></div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <Link className="product-link" href={`/products/${product.slug}`}>View Product <ArrowRight size={14} aria-hidden="true"/></Link>
          </article>)}
        </div> : <div className="empty-products"><p>No finds in this edit just yet.</p><button type="button" onClick={() => { setActiveCategory('All finds'); setQuery('') }}>See all finds</button></div>}
        <div className="shop-endnote">A thoughtful edit, growing with you. <span>{liveProducts.length} real skincare finds to explore.</span></div>
      </section>

      {feature && <section className="feature-banner" id="about">
        <div className="feature-image"><img width={800} height={800} src="/images/products/B0DBF65JYY.webp" alt="Medicube PDRN Pink Peptide Serum" loading="lazy" /></div>
        <div className="feature-copy"><p className="eyebrow">A NOTE FROM GOODKIND</p><h2>Less noise.<br/><em>More good.</em></h2><p>We believe a good routine does not need ten random products. Start with one right step, patch test, and stay consistent for four weeks.</p><Link href="/guides/glass-skin-routine" className="text-link">Build your glass skin routine <ArrowRight size={15} aria-hidden="true"/></Link></div>
      </section>}
      <footer className="store-footer"><Link className="wordmark" href="/"><span className="wordmark-mark">g.</span><span>goodkind<span className="wordmark-dot">.</span></span></Link><p>Korean glass skin finds for USA shoppers.</p><p className="disclosure">As an Amazon Associate I earn from qualifying purchases.</p><nav className="footer-links"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/affiliate-disclosure">Affiliate Disclosure</Link><Link href="/faq">FAQ</Link><Link href="/terms">Terms</Link><Link href="/how-we-choose">How We Choose</Link><Link href="/guides">Guides</Link><Link href="/shop-by-skin-type">Shop by Skin Type</Link></nav><span className="footer-year">© 2026 GOODKIND</span></footer>
    </main>
  )
}
