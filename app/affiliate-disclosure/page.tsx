import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { seoMeta, breadcrumbLd } from '@/lib/seo'
import { pageSeo } from '@/lib/seo-data'
export const metadata:Metadata=seoMeta({title:pageSeo['disclosure'].title,description:pageSeo['disclosure'].description,path:'/affiliate-disclosure'})
export default function Page(){return <SiteShell>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbLd([{name:'Home',path:'/'},{name:'Affiliate Disclosure',path:'/affiliate-disclosure'}]))}}/>
<article className="page-wrap"><p className="breadcrumb"><Link href="/">Home</Link> / Affiliate Disclosure</p><p className="eyebrow">GOODKIND</p><h1>Affiliate Disclosure</h1>
<h2>How affiliate links work</h2><p>As an Amazon Associate I earn from qualifying purchases. Product links on Goodkind go to Amazon with our affiliate tag. If you buy through a link, we may earn a commission at no extra cost to you — the price you pay is the same as it would be without our link. This commission is how a free shopping guide like Goodkind pays for research and hosting.</p>
<h2>Why prices are checked live</h2><p>Prices and availability change on Amazon, sometimes daily, and US and UK listings can differ in price, size, shade and seller. That is why we never print a manual price, rating or review count on Goodkind: every product button says Check Amazon Price and takes you to the exact listing, where you can confirm the live price, pack size and seller before ordering.</p>
<h2>How picks are chosen</h2><p>Our picks are research-based, ranked by real demand signals — bestseller rankings, search trends and review volume — and by fit for a simple routine. Commission rates do not change the order of products on this site, and we do not claim hands-on lab testing we have not done. Where a product suits only some skin types, the product page says who should skip it as clearly as who it suits.</p>
<h2>Your part</h2><p>Always check the exact listing before ordering: brand name, seller, size, shade and ingredient list, especially if your skin is sensitive or you are pregnant, breastfeeding or using prescription treatments. Skincare content here is cosmetic information, not medical advice. Thank you for shopping through our links when a pick is right for you — it keeps the edit free for every reader.</p>
<p><Link className="text-link" href="/#shop">View Products →</Link> · <Link className="text-link" href="/guides/glass-skin-routine">Glass skin routine guide →</Link></p>
</article></SiteShell>}
