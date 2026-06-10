import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'モッピー招待コード【2026年最新】beWuA1b7 | コードバンク',
  description:
    'モッピーの招待コード「beWuA1b7」を無料配布中。2026年最新の紹介コードで登録すると入会ボーナスポイントがもらえます。1クリックでコピーして今すぐ登録しよう。',
  keywords: 'モッピー,招待コード,紹介コード,2026,ポイントサイト,入会ボーナス,beWuA1b7,副収入',
  openGraph: {
    title: 'モッピー招待コード【2026年最新】beWuA1b7 | コードバンク',
    description:
      'モッピーの招待コード「beWuA1b7」を無料配布中。2026年最新の紹介コードで登録すると入会ボーナスポイントがもらえます。',
    type: 'website',
    locale: 'ja_JP',
    siteName: 'コードバンク',
  },
  twitter: {
    card: 'summary',
    title: 'モッピー招待コード【2026年最新】beWuA1b7',
    description: 'モッピーの招待コード「beWuA1b7」を無料配布中。今すぐコピーして登録しよう。',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  )
}
