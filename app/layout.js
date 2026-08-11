import './globals.css'
import { SessionProvider } from 'next-auth/react'

export const metadata = {
  title: 'ResumeIQ — Evidence-based career matching',
  description: 'Understand how your experience maps to the role, beyond keywords.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  )
}
