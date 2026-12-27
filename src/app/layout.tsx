import { Metadata } from 'next'
import { RELOAD_ON_MISSING_FILE } from '@/utils/reloadScript'
import { Providers } from './chakra-providers'

export const metadata: Metadata = {
  metadataBase: new URL('https://hamzaabamboo.github.io'),
  title: 'Kanji Tracker',
  description: 'Track Kanji You know',
  openGraph: {
    type: 'website',
    title: 'Kanji Tracker',
    description: 'Track Kanji You know',
    images: [{ url: '/kanji-tracker/og.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: RELOAD_ON_MISSING_FILE }} />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}

