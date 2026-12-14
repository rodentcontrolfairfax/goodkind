import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'

export const metadata: Metadata = {
  title: 'Page Not Found | Korean Skincare Finds | Goodkind',
  description: 'This Goodkind page could not be found. Browse Korean skincare finds, toner pads, collagen masks and PDRN serum for USA shoppers, with routine notes and live prices.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <SiteShell>
      <article className="page-wrap">
        <p className="eyebrow">404 — Page not found</p>
        <h1>This page wandered off.</h1>
        <p>The page you are looking for may have moved, or the link may be old. Your glass skin routine is still here — start with our popular finds, browse by category, or follow the routine guide step by step.</p>
        <h2>Popular right now</h2>
        <ul>
          <li><Link href="/">Korean skincare routine popular finds</Link></li>
          <li><Link href="/category/toner-pads">Best Korean toner pads</Link></li>
          <li><Link href="/category/masks">Best Korean collagen masks</Link></li>
          <li><Link href="/category/serums">PDRN and Korean serums</Link></li>
          <li><Link href="/guides/glass-skin-routine">Glass skin routine guide</Link></li>
          <li><Link href="/shop-by-skin-type">Shop by skin type</Link></li>
        </ul>
        <p><Link className="button button-dark" href="/">View Products →</Link></p>
      </article>
    </SiteShell>
  )
}
