import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PCG & MindRift - Solving Business Problems with Intelligent Technology',
  description: 'We combine strategic thinking with cutting-edge technology to deliver measurable business outcomes. From helpdesk solutions to AI automation, we help businesses scale efficiently.',
  keywords: 'business solutions, digital transformation, helpdesk, CRM, AI automation, business technology, PCG, MindRift',
  authors: [{ name: 'PCG POREE CONSULTING GROUP & MindRift Team' }],
  creator: 'PCG POREE CONSULTING GROUP & MindRift',
  publisher: 'PCG POREE CONSULTING GROUP & MindRift',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://your-domain.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'PCG & MindRift - Solving Business Problems with Intelligent Technology',
    description: 'We combine strategic thinking with cutting-edge technology to deliver measurable business outcomes.',
    url: 'https://your-domain.com',
    siteName: 'PCG & MindRift',
    images: [
      {
        url: '/PCG_MindRift_Co_Logo-06.jpg',
        width: 1200,
        height: 630,
        alt: 'PCG & MindRift - Business Technology Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PCG & MindRift - Solving Business Problems with Intelligent Technology',
    description: 'We combine strategic thinking with cutting-edge technology to deliver measurable business outcomes.',
    images: ['/PCG_MindRift_Co_Logo-06.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/PCG_MindRift_Co_Logo-06.jpg" />
        <link rel="apple-touch-icon" href="/PCG_MindRift_Co_Logo-06.jpg" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
