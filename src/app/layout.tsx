import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Agent Contact Manager',
  description: 'Manage your contacts, categorized into Hot, Warm, and Cold markets.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="flex-between mb-8 glass" style={{ padding: '1rem 2rem', borderRadius: '16px' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Agent<span style={{color: 'var(--primary)'}}>Connect</span></h1>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
