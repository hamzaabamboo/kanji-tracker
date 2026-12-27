import { Metadata } from 'next'
import { RELOAD_ON_MISSING_FILE } from '@/utils/reloadScript'
import { Providers } from './chakra-providers'

export const metadata: Metadata = {
  title: 'Kanji Tracker',
  description: 'Track Kanji You know',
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

