export const dynamic='force-static'
import type { MetadataRoute } from 'next'
import { products, categories, categorySlug } from '@/lib/products'
import { guides } from '@/lib/guides'
import { siteUrl } from '@/lib/seo'
export default function sitemap():MetadataRoute.Sitemap{
 const now=new Date()
 return [
  {url:siteUrl+'/',lastModified:now,changeFrequency:'weekly',priority:1},
  ...categories.filter(c=>c!=='All finds').map(c=>({url:`${siteUrl}/category/${categorySlug(c)}`,lastModified:now,changeFrequency:'weekly' as const,priority:0.8})),
  ...products.map(p=>({url:`${siteUrl}/products/${p.slug}`,lastModified:now,changeFrequency:'weekly' as const,priority:0.7})),
  ...guides.map(g=>({url:`${siteUrl}/guides/${g.slug}`,lastModified:now,changeFrequency:'monthly' as const,priority:0.8})),
  ...['/guides','/shop-by-skin-type','/how-we-choose','/faq'].map(u=>({url:siteUrl+u,lastModified:now,changeFrequency:'monthly' as const,priority:0.7})),
  ...['/about','/contact','/privacy','/affiliate-disclosure','/terms'].map(u=>({url:siteUrl+u,lastModified:now,changeFrequency:'yearly' as const,priority:0.3})),
 ]
}
