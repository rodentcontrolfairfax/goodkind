import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { guides } from '@/lib/guides'
import { products, categories, categorySlug } from '@/lib/products'
import { SiteShell, ProductCard } from '@/components/site-shell'
import { seoMeta, siteUrl, breadcrumbLd } from '@/lib/seo'
import { guideSeo } from '@/lib/seo-data'

export function generateStaticParams(){return guides.map(g=>({slug:g.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const g=guides.find(x=>x.slug===slug); if(!g) return {}
 const seo=guideSeo[g.slug]
 return seoMeta({title:seo.title,description:seo.description,path:`/guides/${g.slug}`,image:products[0].image,type:'article'})
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const g=guides.find(x=>x.slug===slug); if(!g) notFound()
 const jsonLd=[
  {'@context':'https://schema.org','@type':'Article',headline:g.title,description:guideSeo[g.slug].description,author:{'@type':'Organization',name:'Goodkind'},publisher:{'@type':'Organization',name:'Goodkind'},mainEntityOfPage:siteUrl+`/guides/${g.slug}`,inLanguage:'en-US'},
  breadcrumbLd([{name:'Home',path:'/'},{name:'Guides',path:'/guides'},{name:g.title,path:`/guides/${g.slug}`}]),
 ]
 return <SiteShell>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
  <article className="page-wrap">
  <p className="breadcrumb"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / {g.title}</p>
  <p className="eyebrow">GOODKIND GUIDE · UPDATED DECEMBER 2026</p><h1>{g.title}</h1><p>{guideSeo[g.slug].description}</p>
  <p className="disclosure-note">As an Amazon Associate I earn from qualifying purchases. Research-based picks, not hands-on lab tests.</p>
  {g.body.map(([h,t])=><div key={h}><h2>{h}</h2><p>{t}</p></div>)}
  <h2>Start with these finds</h2>
  <div className="product-grid">{(((g as any).productSlugs?products.filter(p=>(g as any).productSlugs.includes(p.slug)):products.slice(0,4))).map(p=><ProductCard key={p.slug} p={p}/>)}</div>
  <h2>Shop by category</h2>
  <p>{categories.filter(c=>c!=='All finds').slice(0,8).map(c=><span key={c}><Link className="text-link" href={`/category/${categorySlug(c)}`}>{c}</Link>{' · '}</span>)}<Link className="text-link" href="/#shop">See all skincare finds →</Link></p>
  <h2>More guides</h2>
  <p>{guides.filter(x=>x.slug!==g.slug).map(x=><span key={x.slug}><Link className="text-link" href={`/guides/${x.slug}`}>{x.title}</Link>{' · '}</span>)}</p>
 </article></SiteShell>
}
