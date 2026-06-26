import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
// @ts-ignore: CSS module side-effect import
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Burka Natural Water - Pure & Refreshing',
  description: 'Premium natural spring water sourced from pristine mountains. Burka - Pure & Refreshing.',
  keywords: 'natural water, spring water, burka, pure water, mineral water',
  authors: [{ name: 'Burka Natural Water' }],
  openGraph: {
    title: 'Burka Natural Water - Pure & Refreshing',
    description: 'Premium natural spring water from pristine mountain sources.',
    url: 'https://burkawater.com',
    siteName: 'Burka Natural Water',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}