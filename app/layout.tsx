import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/site'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: `${site.siteName} · Tratamientos GLP-1 con endocrinos | Primera consulta ${site.consultationPrice}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  generator: 'v0.app',
  applicationName: site.name,
  keywords: [
    'Ozempic',
    'Wegovy',
    'Mounjaro',
    'semaglutida',
    'tirzepatida',
    'endocrino',
    'pérdida de peso',
    'clínica GLP-1',
    'tratamiento adelgazar',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: site.name,
    title: `${site.name} · Tratamientos GLP-1 con endocrinos`,
    description: site.description,
    url: `https://${site.domain}`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} · Tratamientos GLP-1 con endocrinos`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0b7c7c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
