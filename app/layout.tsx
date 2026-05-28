import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Nova Grill Abidjan | Restaurant de Grillades',
  description: "Découvrez l'excellence de la grillade à Abidjan. Nova Grill vous propose une expérience culinaire unique avec des viandes grillées, planchas et cocktails dans un cadre exceptionnel.",
  keywords: ['restaurant', 'grillade', 'Abidjan', 'viandes grillées', 'choukouya', 'plancha', 'brochettes', 'cocktails'],
  openGraph: {
    title: 'Nova Grill Abidjan | Restaurant de Grillades',
    description: "Découvrez l'excellence de la grillade à Abidjan. Une expérience culinaire unique au cœur de la ville.",
    type: 'website',
    locale: 'fr_CI',
  },
}

export const viewport: Viewport = {
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
