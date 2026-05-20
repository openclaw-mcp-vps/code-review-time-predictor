import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Code Review Time Predictor',
  description: 'Predict how long code reviews will take. Analyze PR size, complexity, and team patterns to optimize your review process.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="97ff0afd-1b87-4876-8d12-bd3ae8cbe7bd"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
