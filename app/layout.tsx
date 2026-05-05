import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Content Calendar ROI Tracker — Track which content drives revenue',
  description: 'Link social media posts and blog content to actual sales conversions with attribution tracking. See ROI metrics, attribution paths, and revenue per content piece.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8fd180ba-6a30-4a09-a253-b63b2b1169ee"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
