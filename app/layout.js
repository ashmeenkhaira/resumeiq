import './globals.css'

export const metadata = {
  title: 'ResumeIQ — Evidence-based career matching',
  description: 'Understand how your experience maps to the role, beyond keywords.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
