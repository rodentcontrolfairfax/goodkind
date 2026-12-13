import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { seoMeta, breadcrumbLd } from '@/lib/seo'
import { pageSeo } from '@/lib/seo-data'
export const metadata:Metadata=seoMeta({title:pageSeo['contact'].title,description:pageSeo['contact'].description,path:'/contact'})
export default function Page(){return <SiteShell>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbLd([{name:'Home',path:'/'},{name:'Contact Goodkind',path:'/contact'}]))}}/>
<article className="page-wrap"><p className="breadcrumb"><Link href="/">Home</Link> / Contact Goodkind</p><p className="eyebrow">GOODKIND</p><h1>Contact Goodkind</h1>
<h2>Questions and corrections</h2><p>Questions about a product pick, a broken link, a wrong photo or a correction? Contact the Goodkind edit team and include the product name and the page link so we can check it quickly. If a product has been discontinued, a listing has changed, or a shade or size no longer matches our page, telling us helps every USA and UK shopper who lands here after you.</p>
<h2>Orders, delivery and returns</h2><p>Goodkind does not sell, ship or handle returns for any product. Every purchase happens on Amazon, so for order status, delivery dates, refunds and returns, contact Amazon directly through your Amazon account. UK shoppers should also check delivery and label details on the UK listing before ordering, because US and UK listings can differ in size, shade and SPF labelling.</p>
<h2>Product suggestions</h2><p>We welcome suggestions for high-demand Korean skincare, makeup, hair care and body care finds that USA and UK shoppers are searching for. A suggestion is most useful when it includes the exact product name, why people are looking for it, and which routine step it fills. We only add products after verifying the exact Amazon listing and matching photo — no dummy or repeated finds.</p>
<h2>Response expectations</h2><p>We read every message and prioritise broken links and factual corrections first, because a wrong link costs a shopper time. For skincare questions, our guides on glass skin routine order, toner pads and barrier repair answer the most common beginner questions in plain language. Please do not send medical questions or personal health details; a pharmacist, GP or dermatologist is the right contact for those.</p>
<p><Link className="text-link" href="/#shop">View Products →</Link> · <Link className="text-link" href="/guides/glass-skin-routine">Glass skin routine guide →</Link></p>
</article></SiteShell>}
