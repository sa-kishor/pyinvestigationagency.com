import CTABanner from '@/components/sections/CTABanner'
import CoreServices from '@/components/sections/CoreServices'
import ExpertiseGrid from '@/components/sections/ExpertiseGrid'
import HeroSection from '@/components/sections/HeroSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import JsonLd from '@/components/seo/JsonLd'
import { businessJsonLd, HOME_SEO, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(HOME_SEO)

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessJsonLd()} />
      <HeroSection />
      <CoreServices />
      <WhyChooseUs />
      <ExpertiseGrid />
      <TestimonialsSection />
      <CTABanner />
    </>
  )
}
