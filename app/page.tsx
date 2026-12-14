import type { Metadata } from 'next'
import { Storefront } from '@/components/storefront'
import { seoMeta, siteUrl } from '@/lib/seo'
import { pageSeo } from '@/lib/seo-data'

export const metadata: Metadata = seoMeta({
  title: pageSeo.home.title,
  description: pageSeo.home.description,
  path: '/',
  image: '/images/products/B09V7Z4TJG.webp',
})

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Goodkind',
    url: siteUrl + '/',
    description: pageSeo.home.description,
    inLanguage: 'en-US',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Goodkind',
    url: siteUrl + '/',
    sameAs: ['https://www.pinterest.com/goodkindbeautyfinds/'],
  },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Storefront />
    </>
  )
}
