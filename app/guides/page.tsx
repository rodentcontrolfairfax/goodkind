import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { guides } from '@/lib/guides'
import { categories, categorySlug } from '@/lib/products'
import { seoMeta, breadcrumbLd } from '@/lib/seo'
import { pageSeo } from '@/lib/seo-data'
export const metadata:Metadata=seoMeta({title:pageSeo['guides'].title,description:pageSeo['guides'].description,path:'/guides'})
const notes:Record<string,string>={'korean-skincare-routine':'Morning and evening order, step by step, for beginners who want one clear routine instead of ten random products.','glass-skin-routine':'The simple four-step glass skin routine: cleanse, hydrate, treat, seal and protect, with the four-week rule.','ingredient-guide':'PDRN, niacinamide, ceramides, centella and snail mucin explained in plain language, with where each fits.','toner-pads-guide':'How toner pads fit oily, combination and textured skin, how often to use them, and layering mistakes to avoid.','barrier-repair-guide':'Dry, sensitive winter skin: ceramide creams, gentle cleansing and which actives to pause while your barrier recovers.','skincare-gifts-guide':'Masks, eye patches, lip care and starter sets women actually use, matched to occasion and skin type.'}
export default function Page(){return <SiteShell>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbLd([{name:'Home',path:'/'},{name:'Korean Skincare Guides',path:'/guides'}]))}}/>
<article className="page-wrap"><p className="breadcrumb"><Link href="/">Home</Link> / Guides</p><p className="eyebrow">GOODKIND GUIDES · UPDATED DECEMBER 2026</p><h1>Korean Skincare Guides</h1>
<p>Start here if you are choosing, not just shopping. Each guide answers one real USA and UK search — routine order, toner pads, barrier repair, ingredients, gifts — then links to the category and product pages that match it, so you can compare only related finds. As an Amazon Associate I earn from qualifying purchases; picks are research-based, not hands-on lab tests.</p>
{guides.map(g=><div key={g.slug}><h2><Link className="text-link" href={`/guides/${g.slug}`}>{g.title} →</Link></h2><p>{notes[g.slug]||g.desc}</p></div>)}
<h2>Shop by category</h2>
<p>{categories.filter(c=>c!=='All finds').map(c=><span key={c}><Link className="text-link" href={`/category/${categorySlug(c)}`}>{c}</Link>{' · '}</span>)}</p>
<h2>Not sure where to start?</h2><p>Read the <Link className="text-link" href="/guides/korean-skincare-routine">routine guide</Link> first, then shop <Link className="text-link" href="/shop-by-skin-type">by skin type</Link>. Questions are answered in the <Link className="text-link" href="/faq">FAQ</Link>, and our <Link className="text-link" href="/how-we-choose">How We Choose</Link> page explains how every pick earned its place.</p>
</article></SiteShell>}
