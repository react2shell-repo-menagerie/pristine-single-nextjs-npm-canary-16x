import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (16.x Canary)',
  description: 'Test application for 16.x canary version vulnerability',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
