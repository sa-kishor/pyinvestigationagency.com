import type { Metadata } from 'next'
import { CONTACT, SITE } from '@/lib/constants'
import type { ServiceItem } from '@/lib/data/services'

// Must match the domain Vercel serves without redirecting (www redirects to this one).
export const SITE_URL = 'https://pyinvestigationagency.com'

const OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Py Investigation Agency - private investigation services in Puducherry, Tamil Nadu and Bengaluru',
}

const BUSINESS_ID = `${SITE_URL}/#business`
const WEBSITE_ID = `${SITE_URL}/#website`

const absoluteUrl = (path: string) => `${SITE_URL}${path}`

type PageSeo = {
  title: string
  description: string
  path: string
}

/** Title, description, canonical URL and social previews for one public page. */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE.name,
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

export const HOME_SEO: PageSeo = {
  title: 'Private Detective Agency in Pondicherry | Py Investigation',
  description:
    'Confidential private investigation agency in Pondicherry serving Tamil Nadu and Bengaluru. Matrimonial, corporate, employee, asset and cyber investigations.',
  path: '/',
}

const serviceSeo: Record<string, { title: string; description: string }> = {
  'pre-matrimonial': {
    title: 'Pre-Matrimonial Investigation in Pondicherry & Tamil Nadu',
    description:
      'Confidential pre-matrimonial background checks in Pondicherry, Tamil Nadu and Bengaluru. Verify identity, family, finances, lifestyle and reputation.',
  },
  'post-matrimonial': {
    title: 'Post-Matrimonial Investigation in Pondicherry & Tamil Nadu',
    description:
      'Discreet post-matrimonial investigation in Pondicherry, Tamil Nadu and Bengaluru. Clarity on suspected infidelity or hidden finances, with documented findings.',
  },
  'corporate-investigation': {
    title: 'Corporate Investigation Services in Pondicherry & Tamil Nadu',
    description:
      'Corporate investigation in Pondicherry, Tamil Nadu and Bengaluru: internal fraud, vendor due diligence, workplace misconduct and compliance breaches.',
  },
  'employee-verification': {
    title: 'Employee Background Verification in Pondicherry & Tamil Nadu',
    description:
      'Employee background verification in Pondicherry, Tamil Nadu and Bengaluru. Identity, address, education, employment history and criminal record checks.',
  },
  'forensic-investigation': {
    title: 'Forensic Investigation Services in Pondicherry & Tamil Nadu',
    description:
      'Forensic investigation support in Pondicherry, Tamil Nadu and Bengaluru. Document examination, digital evidence preservation and chain-of-custody records.',
  },
  'asset-tracing': {
    title: 'Asset Tracing Services in Pondicherry & Tamil Nadu',
    description:
      'Asset tracing in Pondicherry, Tamil Nadu and Bengaluru. Identify concealed property, business interests and financial links for legal and family disputes.',
  },
  'cyber-crime': {
    title: 'Cyber Crime Investigation in Pondicherry & Tamil Nadu',
    description:
      'Cyber crime investigation in Pondicherry, Tamil Nadu and Bengaluru. Online harassment, account compromise, impersonation and digital fraud evidence.',
  },
}

export function serviceMetadata(service: ServiceItem): Metadata {
  const seo = serviceSeo[service.id]
  return pageMetadata({
    title: seo?.title ?? `${service.title} | ${SITE.name}`,
    description: seo?.description ?? service.shortDesc,
    path: service.slug,
  })
}

const AREA_SERVED = [
  { '@type': 'City', name: 'Puducherry', alternateName: 'Pondicherry' },
  { '@type': 'State', name: 'Tamil Nadu' },
  { '@type': 'City', name: 'Bengaluru', alternateName: 'Bangalore' },
]

export function businessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': BUSINESS_ID,
        name: SITE.name,
        url: absoluteUrl('/'),
        description: HOME_SEO.description,
        logo: absoluteUrl('/logo.png'),
        image: absoluteUrl(OG_IMAGE.url),
        telephone: CONTACT.phone,
        email: CONTACT.email,
        contactPoint: [CONTACT.phone, CONTACT.phone2].map((telephone) => ({
          '@type': 'ContactPoint',
          telephone,
          contactType: 'customer service',
          areaServed: 'IN',
        })),
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'No 141A, 1st Floor, Opposite to Police Station, Cuddalore Main Road, Mudaliarpet',
          addressLocality: 'Puducherry',
          addressRegion: 'Puducherry',
          postalCode: '605004',
          addressCountry: 'IN',
        },
        areaServed: AREA_SERVED,
        sameAs: [
          'https://www.facebook.com/profile.php?id=61590361357500',
          'https://www.justdial.com/Pondicherry/PY-Investigation-Agency-Opposite-To-Police-Station-Mudaliarpet/0413PX413-X413-240909161629-L2I5_BZDET',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE.name,
        url: absoluteUrl('/'),
        inLanguage: 'en-IN',
        publisher: { '@id': BUSINESS_ID },
      },
    ],
  }
}

export function serviceJsonLd(service: ServiceItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(service.slug)}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.fullDesc,
    url: absoluteUrl(service.slug),
    provider: {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: SITE.name,
      url: absoluteUrl('/'),
    },
    areaServed: AREA_SERVED,
  }
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
