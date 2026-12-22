import type { Metadata } from 'next'
import { Anton, Manrope } from 'next/font/google'
import './globals.css'

const judul = Anton({ subsets: ['latin'], weight: '400', variable: '--judul' })
const huruf = Manrope({ subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--huruf' })

export const metadata: Metadata = {
  title: 'Aaliyah Callula Ramdani | Portofolio 2026',
  description: 'Portofolio Aaliyah Callula Ramdani, mahasiswa S1 Administrasi Publik Universitas Katolik Parahyangan: Sales & Marketing, ticketing, dan koordinasi kegiatan.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${judul.variable} ${huruf.variable}`}>{children}</body>
    </html>
  )
}
