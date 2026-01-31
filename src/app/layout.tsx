import type { Metadata } from 'next'
import { Inter, Outfit, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { clsx } from 'clsx'

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({ 
  subsets: ['latin'], 
  variable: '--font-outfit',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NOEMA | On-Chain Intelligence Dossier',
  description: 'NOEMA provides causal awareness for market movements through behavioral clustering and structural signal analysis.',
}

import { AuthProvider } from '@/lib/auth/AuthContext'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={clsx(inter.variable, outfit.variable, mono.variable)}>
      <body className="font-sans bg-background text-text-primary min-h-screen relative">
        <div className="noise-bg" />
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
