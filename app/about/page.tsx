import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { seoMeta, breadcrumbLd } from '@/lib/seo'
import { pageSeo } from '@/lib/seo-data'
export const metadata:Metadata=seoMeta({title:pageSeo['about'].title,description:pageSeo['about'].description,path:'/about'})
export default function Page(){return <SiteShell>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbLd([{name:'Home',path:'/'},{name:'About Goodkind',path:'/about'}]))}}/>
<article className="page-wrap"><p className="breadcrumb"><Link href="/">Home</Link> / About Goodkind</p><p className="eyebrow">GOODKIND</p><h1>About Goodkind</h1>
<h2>What Goodkind is</h2><p>Goodkind is a researched edit of Korean glass skin and skincare finds for USA and UK shoppers. Instead of listing thousands of products, we rank a small selection of real, high-demand finds — toner pads, collagen masks, PDRN serums, barrier creams, eye patches, lip care, makeup, hair care and body care — in demand order, with honest notes on who each product suits, who should skip it, and where it fits in a routine.</p>
<h2>How we pick products</h2><p>Picks are research-based. We look at what shoppers in the USA and UK are actually searching for and buying: bestseller rankings, bought-in-past-month demand signals, review volume, Korean retail awards such as Olive Young, and Pinterest search trends for routines people save and repeat. A product only appears here when its exact Amazon listing can be verified, its photo matches the product, and it fits a clear routine step. We do not claim hands-on lab testing, and we never print manual Amazon prices because they change — every product button checks the live price on Amazon.</p>
<h2>Who Goodkind is for</h2><p>Goodkind is for beginners who want a simple Korean skincare routine without ten random products, and for returning shoppers who want the next right step for dry winter skin, visible pores, dullness or a sensitive barrier. Our guides explain routine order in plain language, and every category page explains how to choose before you spend anything.</p>
<h2>Honest limits</h2><p>Skincare here is cosmetic information, not medical advice. Patch test new actives, introduce one product at a time, and see a pharmacist, GP or dermatologist for persistent rash, pain, swelling or worsening acne. As an Amazon Associate I earn from qualifying purchases — that commission never changes the order of our picks, which follows demand and fit for the routine.</p>
<p><Link className="text-link" href="/#shop">View Products →</Link> · <Link className="text-link" href="/guides/glass-skin-routine">Glass skin routine guide →</Link></p>
</article></SiteShell>}
