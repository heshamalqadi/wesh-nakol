import { Cairo } from 'next/font/google'

const cairo = Cairo({ subsets: ['arabic'], weight: ['400','600','700','800','900'] })

export const metadata = {
  title: 'وش ناكل؟ — استبانة',
  description: 'شاركنا رأيك وساعدنا نبني تطبيق وش ناكل؟',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className} style={{ margin: 0, background: '#1A1A2E' }}>
        {children}
      </body>
    </html>
  )
}
