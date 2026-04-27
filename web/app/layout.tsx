import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ShipNova — Global Shipping & Package Tracking',
    template: '%s | ShipNova',
  },
  description:
    'Track your shipments in real-time with ShipNova. Fast, reliable global shipping with live package tracking across 150+ countries.',
  keywords: ['shipping', 'package tracking', 'shipment tracking', 'ShipNova', 'courier'],
  authors: [{ name: 'ShipNova' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://shippnova.com'),
  openGraph: {
    title: 'ShipNova — Global Shipping & Package Tracking',
    description: 'Track your shipments in real-time. Fast and reliable.',
    url: 'https://shippnova.com',
    siteName: 'ShipNova',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShipNova — Global Shipping & Package Tracking',
    description: 'Track your shipments in real-time.',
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
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="font-body bg-slate-50 text-navy-900 antialiased">
        {children}
      </body>
    </html>
  )
}
