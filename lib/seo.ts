import type { Metadata } from 'next'

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://goodkind-2e5x.vercel.app').replace(/\/$/, '')

export function seoMeta(opts: {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
}): Metadata {
  const url = siteUrl + opts.path
  const image = opts.image ? siteUrl + opts.image : siteUrl + '/images/products/B09V7Z4TJG.webp'
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: 'Goodkind',
      locale: 'en_US',
      type: opts.type || 'website',
      images: [{ url: image, alt: opts.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [image],
    },
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: siteUrl + it.path,
    })),
  }
}
