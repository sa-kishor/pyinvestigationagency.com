import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// /admin is not listed here on purpose: it is marked noindex, and crawlers
// must be able to fetch it to see that.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
