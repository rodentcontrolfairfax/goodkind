import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { seoMeta, breadcrumbLd } from '@/lib/seo'
import { pageSeo } from '@/lib/seo-data'
export const metadata:Metadata=seoMeta({title:pageSeo['privacy'].title,description:pageSeo['privacy'].description,path:'/privacy'})
export default function Page(){return <SiteShell>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbLd([{name:'Home',path:'/'},{name:'Privacy Policy',path:'/privacy'}]))}}/>
<article className="page-wrap"><p className="breadcrumb"><Link href="/">Home</Link> / Privacy Policy</p><p className="eyebrow">GOODKIND</p><h1>Privacy Policy</h1>
<h2>What we collect</h2><p>Goodkind collects only the minimum information needed to run this website, such as basic, aggregated analytics about pages visited, device type and approximate region. This helps us understand which categories and guides USA and UK shoppers actually use, so we can improve them. We do not sell personal information, and we do not ask you to create an account to read our guides or view products.</p>
<h2>Amazon affiliate cookies</h2><p>Links to Amazon on this site are affiliate links. When you click one, Amazon may use cookies to attribute qualifying purchases to Goodkind, which is how we earn a commission at no extra cost to you. As an Amazon Associate I earn from qualifying purchases. Amazon’s own privacy notice explains how Amazon handles your information once you leave this site, including your orders, delivery and returns.</p>
<h2>Cookies and your choices</h2><p>You can control or delete cookies in your browser settings at any time, and most browsers let you block third-party cookies entirely. Blocking cookies will not stop you reading Goodkind, though some Amazon features may work differently after you click through. Analytics cookies, where used, are for understanding page performance in aggregate, not for identifying individual visitors.</p>
<h2>Children and external links</h2><p>Goodkind is a shopping guide for adult shoppers and is not directed at children. Our pages link to Amazon and occasionally to Pinterest; those sites have their own privacy policies, which we recommend reading. If this policy changes, the updated version will be published on this page with the same plain-language approach.</p>
<p><Link className="text-link" href="/#shop">View Products →</Link> · <Link className="text-link" href="/guides/glass-skin-routine">Glass skin routine guide →</Link></p>
</article></SiteShell>}
