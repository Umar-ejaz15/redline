import type { Metadata } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { CartSidebar } from '@/components/layout/CartSidebar'
import { Footer } from '@/components/layout/Footer'
import { ToastContainer } from '@/components/ui/Toast'
import { ThemeSync } from '@/components/layout/ThemeSync'

const display = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
})

const body = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const mono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'REDLINE — Mouse Pads & Desk Pads Built for the Dark Room',
  description:
    'Speed, control, and hybrid mouse pads engineered for PC gamers and desk pros. Honest specs, free U.S. shipping over $35, and a 30-day glide guarantee.',
  keywords: ['mouse pad', 'desk pad', 'gaming mouse pad', 'speed pad', 'control pad', 'XL desk pad'],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var s=localStorage.getItem('redline-theme');var t=s?JSON.parse(s).state.theme:'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`
        }} />
      </head>
      <body className="min-h-screen flex flex-col bg-ink text-fg font-body">
        <Providers>
          <ThemeSync />
          <AnnouncementBar />
          <Header />
          <CartSidebar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ToastContainer />
        </Providers>
      </body>
    </html>
  )
}
