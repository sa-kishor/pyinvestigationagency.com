import ServiceDetailLayout from '@/components/sections/ServiceDetailLayout'
import { services } from '@/lib/data/services'
import { serviceMetadata } from '@/lib/seo'

export const metadata = serviceMetadata(services.find((item) => item.id === 'asset-tracing')!)

export default function AssetTracingPage() {
  const service = services.find((item) => item.id === 'asset-tracing')
  if (!service) return null

  const related = services.filter((item) => service.related.includes(item.id))

  return <ServiceDetailLayout service={service} relatedServices={related} />
}
