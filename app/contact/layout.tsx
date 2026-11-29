import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact Py Investigation Agency | Detective in Pondicherry',
  description:
    'Contact Py Investigation Agency in Mudaliarpet, Pondicherry for a confidential consultation. Call, WhatsApp or send an enquiry about your case.',
  path: '/contact',
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      {children}
    </>
  )
}
