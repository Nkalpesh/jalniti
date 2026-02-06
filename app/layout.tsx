import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JalNiti - Turn invisible groundwater into a visible wallet',
  description: 'Farmer-centric groundwater solvency and crop advisory platform',
  manifest: '/manifest.json',
  themeColor: '#0F2A44',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi" dir="ltr">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  )
}
