import type { MetadataRoute } from 'next'
import { services } from '@/lib/data/services'
import { SITE_URL } from '@/lib/seo'

// Update when page content meaningfully changes.
const LAST_MODIFIED = '2026-11-29'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/about', '/services', ...services.map((s) => s.slug), '/reviews', '/contact']

  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
  }))
}
