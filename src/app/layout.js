import { CartProvider } from "@/context/CartContext";
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: {
    template: '%s · QRBite',
    default: 'QRBite — Smart QR Ordering',
  },
  description: 'Smart QR-based restaurant ordering system. Scan, browse, and order — no waiter needed.',
  keywords: ['restaurant', 'QR code', 'ordering', 'menu', 'food'],
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}