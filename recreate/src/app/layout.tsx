import type { Metadata } from 'next'
import './globals.css'
import { getSession } from '@/lib/auth'
import Navbar from '@/components/Navbar'

import { CartProvider } from '@/lib/CartContext'

export const metadata: Metadata = {
  title: 'Recreate | Premium Shopping',
  description: 'Shop the best Men, Women, and Kids clothing',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar session={session} />
          <main className="container" style={{ minHeight: '80vh', paddingBottom: '4rem' }}>
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  )
}
