import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Injection Test Suite',
  description: 'Automated testing suite that runs common prompt injection patterns against your prompts and rates vulnerability.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="42573d8a-2882-4bef-baad-161272985f7b"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
