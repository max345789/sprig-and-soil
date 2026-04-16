import './globals.css'
import Navbar from '@/components/layout/Navbar'
import MobileTabBar from '@/components/layout/MobileTabBar'
import Footer from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { LocalBusinessSchema } from '@/components/seo/LocalBusinessSchema'

export const metadata = {
  metadataBase: new URL('https://sprigandsoil.in'),
  title: {
    default: 'Sprig & Soil — Fresh Microgreens Delivery Kerala',
    template: '%s | Sprig & Soil'
  },
  description: 'Fresh microgreens harvested within 48 hours, delivered weekly to Pattambi, Valanchery, Pallipuram & Pulamanthole. Kerala grown, chemical-free.',
  keywords: ['microgreens Kerala', 'microgreens Pattambi', 'fresh microgreens delivery', 'microgreens Valanchery', 'weekly vegetable delivery Kerala'],
  authors: [{ name: 'Sprig & Soil' }],
  creator: 'Sprig & Soil',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://sprigandsoil.in',
    siteName: 'Sprig & Soil',
    title: 'Sprig & Soil — Fresh Microgreens Delivered Weekly in Kerala',
    description: 'Farm-fresh microgreens delivered to your door every Sunday. Serving Pattambi, Valanchery, Pallipuram & Pulamanthole.',
    images: [{
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Fresh microgreens from Sprig & Soil, Kerala'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sprig & Soil — Fresh Microgreens Kerala',
    description: 'Weekly microgreen delivery in Pattambi, Valanchery, Pallipuram & Pulamanthole.',
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true }
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <LocalBusinessSchema />
      </head>
      <body suppressHydrationWarning className="bg-surface text-text-primary font-body flex flex-col min-h-screen pb-16 md:pb-0">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileTabBar />
        <WhatsAppButton variant="floating" />
      </body>
    </html>
  )
}
