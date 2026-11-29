import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Client Reviews | Py Investigation Agency Pondicherry',
  description:
    'Read what clients say about Py Investigation Agency, a private investigation agency in Pondicherry serving Tamil Nadu and Bengaluru.',
  path: '/reviews',
})

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Reviews', path: '/reviews' },
        ])}
      />
      {children}
    </>
  )
}
