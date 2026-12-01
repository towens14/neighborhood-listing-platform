import type { Metadata } from 'next'
import Link from 'next/link'
import '../index.css'

export const metadata: Metadata = { title: 'Neighborhood Listing Platform' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-header-inner">
            <Link href="/" className="site-brand">
              <span className="site-brand-mark" aria-hidden="true">⌂</span>
              Neighborhood
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/">Properties</Link>
              <Link href="/services">Local services</Link>
              <Link href="/account" className="site-account">Account</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  )
}
