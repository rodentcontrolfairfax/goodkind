import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { seoMeta, breadcrumbLd } from '@/lib/seo'
import { pageSeo } from '@/lib/seo-data'
export const metadata:Metadata=seoMeta({title:pageSeo['faq'].title,description:pageSeo['faq'].description,path:'/faq'})
const faqs=[
['What order should a Korean skincare routine go in?','Thinnest to thickest: cleanse, toner or toner pads, serum, moisturiser, then SPF in the morning. In the evening, remove makeup and sunscreen first, use a mask two or three nights a week, then serum and barrier cream. Our full routine guide walks through morning and evening step by step.'],
['I am a beginner. What should I buy first?','Start with four steps: a gentle cleanser, a hydrating toner, one serum for your main concern, and a barrier cream — plus sunscreen every morning. Add toner pads or a collagen mask later. Buying one product at a time means you know exactly what helps and what irritates.'],
['What is PDRN serum and why is it trending?','PDRN is the ingredient behind the pink serum and jelly mask trend searched heavily in the USA and UK. In cosmetics it is used for glow and a smoother, bouncier look. Treat it as your one treatment serum step before moisturiser, patch test first, and remember it is a cosmetic product, not a medical treatment.'],
['How often should I use toner pads?','Start two to three evenings a week after cleansing. Oily, resilient skin may build to daily use; sensitive or dry skin usually prefers fewer sessions and a barrier cream afterwards. Never stack strong exfoliating pads, retinal and a mud mask on the same night.'],
['How do I patch test a new product?','Apply a small amount to your jawline or behind the ear once a day for three days. If there is no stinging, redness or breakout, introduce it into your routine a few times a week, then build up. Patch testing matters most for exfoliants, retinal and fragranced products.'],
['Why is there no price on Goodkind product pages?','Amazon prices change often and differ between USA and UK listings, so printing a price here would mislead you. Every product button checks the live price, pack size and seller on Amazon before you order. As an Amazon Associate I earn from qualifying purchases.'],
['Are Goodkind picks tested in a lab?','No, and we do not claim otherwise. Picks are research-based: demand signals, bestseller rankings, review volume, Korean retail awards and search trends, checked against exact Amazon listings with matching photos. Our How We Choose page explains the method and its limits.'],
['Which sunscreen should USA and UK shoppers buy?','Check the label on your local listing, because the official USA version of some Korean sunscreens carries a different SPF rating than the Korean or UK version. Use two finger lengths for face and neck every morning and reapply outdoors.'],
['What if a product irritates my skin?','Stop the newest product, simplify to gentle cleansing, moisturiser and SPF, and give your barrier one to two calm weeks. Persistent rash, swelling, pain or worsening acne needs a pharmacist, GP or dermatologist rather than another purchase.'],
['How long before a routine shows a difference?','Give a consistent routine at least four weeks. Hydration and comfort often improve first; tone and texture change slowly. Sunscreen every morning protects progress, and changing everything at once makes results impossible to judge.'],
]
export default function Page(){return <SiteShell>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},breadcrumbLd([{name:'Home',path:'/'},{name:'Korean Skincare FAQ',path:'/faq'}])])}}/>
<article className="page-wrap"><p className="breadcrumb"><Link href="/">Home</Link> / FAQ</p><p className="eyebrow">GOODKIND FAQ · UPDATED DECEMBER 2026</p><h1>Korean Skincare FAQ</h1>
<p>Straight answers for USA and UK shoppers building a Korean skincare routine: what to buy first, how toner pads and PDRN serum fit, how to patch test, and why prices are checked live on Amazon. As an Amazon Associate I earn from qualifying purchases.</p>
{faqs.map(([q,a])=><div key={q}><h2>{q}</h2><p>{a}</p></div>)}
<h2>Still choosing?</h2><p>Start with the <Link className="text-link" href="/guides/korean-skincare-routine">Korean skincare routine guide</Link>, shop <Link className="text-link" href="/shop-by-skin-type">by skin type</Link> so you only see related finds, or read <Link className="text-link" href="/how-we-choose">how we choose products</Link> before you spend anything.</p>
</article></SiteShell>}
