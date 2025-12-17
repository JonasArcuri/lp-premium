import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/tokens.css'
import '@/styles/globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Steck | Desenvolvimento B2B Premium',
  description:
    'Studio B2B especializado em desenvolvimento de software premium. Do conceito ao scale, entregamos soluções sob medida para empresas que buscam excelência técnica e impacto real.',
  keywords: [
    'desenvolvimento B2B',
    'software premium',
    'MVP',
    'escalabilidade',
    'Next.js',
    'TypeScript',
    'consultoria técnica',
  ],
  authors: [{ name: 'Steck' }],
  openGraph: {
    title: 'Steck | Desenvolvimento B2B Premium',
    description:
      'Studio B2B especializado em desenvolvimento de software premium. Do conceito ao scale, entregamos soluções sob medida.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Steck | Desenvolvimento B2B Premium',
    description:
      'Studio B2B especializado em desenvolvimento de software premium.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

