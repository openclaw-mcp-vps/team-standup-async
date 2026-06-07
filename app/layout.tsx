import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'StandupSync — Async Standups with Automatic Slack Summaries',
  description: 'Daily standup forms your team fills out asynchronously. AI detects blockers and posts summaries to Slack automatically.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6565db62-d4d1-46c2-ad15-0992e2f44c47"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
