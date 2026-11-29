import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import Navbar from '@/components/layout/Navbar'
import LayoutContent from '@/app/LayoutContent'
import { SITE } from '@/lib/constants'
import { HOME_SEO, SITE_URL } from '@/lib/seo'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_SEO.title,
    template: `%s | ${SITE.name}`,
  },
  description: HOME_SEO.description,
  applicationName: SITE.name,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className="bg-brand-black">
      <body className={`${poppins.className} min-h-screen bg-brand-black text-brand-white antialiased`}>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <LayoutContent>
              <div className="relative flex min-h-screen flex-col">
                {children}
              </div>
            </LayoutContent>
          </main>
          <Footer />
          <FloatingActions />
        </div>
      </body>
    </html>
  )
}
