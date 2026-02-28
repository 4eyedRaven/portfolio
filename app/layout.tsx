import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Syne, DM_Sans, Noto_Sans_JP, Noto_Sans_SC, Noto_Sans_KR, Noto_Sans_Arabic, Noto_Sans_Devanagari } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import { SmartThemeInit } from '@/components/SmartThemeInit'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
})

const notoJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-cjk-jp',
  display: 'swap',
})

const notoSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-cjk-sc',
  display: 'swap',
})

const notoKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-cjk-kr',
  display: 'swap',
})

const notoArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-devanagari',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#0d1117',
}

export const metadata: Metadata = {
  title: 'Josh Loughran — AI Product Engineer',
  description:
    'AI product engineer specializing in Designcenter NX AI features, marine routing workflows, and full-stack prototyping. Senior Product Designer at Siemens Digital Industries Software.',
  openGraph: {
    title: 'Josh Loughran — AI Product Engineer',
    description:
      'AI product engineer specializing in Designcenter NX AI features, marine routing, and full-stack prototyping.',
    url: 'https://joshloughran.com',
    siteName: 'Josh Loughran',
    images: [{ url: 'https://joshloughran.com/josh_headshot.jpg' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Josh Loughran — AI Product Engineer',
    description:
      'AI product engineer specializing in Designcenter NX AI features, marine routing, and full-stack prototyping.',
    images: ['https://joshloughran.com/josh_headshot.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon/android-icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/favicon/apple-icon-57x57.png', sizes: '57x57', type: 'image/png' },
      { url: '/favicon/apple-icon-60x60.png', sizes: '60x60', type: 'image/png' },
      { url: '/favicon/apple-icon-72x72.png', sizes: '72x72', type: 'image/png' },
      { url: '/favicon/apple-icon-76x76.png', sizes: '76x76', type: 'image/png' },
      { url: '/favicon/apple-icon-114x114.png', sizes: '114x114', type: 'image/png' },
      { url: '/favicon/apple-icon-120x120.png', sizes: '120x120', type: 'image/png' },
      { url: '/favicon/apple-icon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/favicon/apple-icon-152x152.png', sizes: '152x152', type: 'image/png' },
      { url: '/favicon/apple-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: { url: '/favicon/favicon.ico' },
  },
  manifest: '/favicon/manifest.json',
  other: {
    'msapplication-TileColor': '#0d1117',
    'msapplication-TileImage': '/favicon/ms-icon-144x144.png',
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Josh Loughran',
  url: 'https://joshloughran.com',
  image: {
    '@type': 'ImageObject',
    url: 'https://joshloughran.com/josh_headshot.jpg',
    width: 400,
    height: 400,
  },
  jobTitle: 'AI Product Engineer',
  description:
    'AI product engineer specializing in Designcenter NX AI features, marine routing workflows, and full-stack prototyping. Senior Product Designer at Siemens Digital Industries Software.',
  sameAs: [
    'https://www.linkedin.com/in/josh-loughran/',
    'https://github.com/4eyedRaven',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Siemens Digital Industries Software',
    url: 'https://www.sw.siemens.com',
    sameAs: 'https://www.siemens.com/global/en/company/digital-industries.html',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Cincinnati',
    url: 'https://www.uc.edu',
  },
  knowsAbout: [
    'Designcenter NX',
    'Marine Routing',
    'AI Product Engineering',
    'UX Design',
    'LLM Integration',
    'CAD/PLM Software',
    'React',
    'Python',
    'Privacy by Design',
  ],
}

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Josh Loughran - Featured Work',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      url: 'https://joshloughran.com/#work',
      item: {
        '@type': 'CreativeWork',
        name: 'Designcenter NX AI Suite',
        description:
          'UX lead and product requirements owner for AI capabilities in Designcenter NX including NX Design Copilot, Command Prediction, and Selection Prediction.',
        url: 'https://joshloughran.com/#work',
        creator: { '@type': 'Person', name: 'Josh Loughran' },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      url: 'https://joshloughran.com/#work',
      item: {
        '@type': 'CreativeWork',
        name: 'Marine Routing Domain Expertise',
        description:
          'Subject-matter expert in marine electrical and mechanical routing workflows, supporting major shipbuilder engagements at Siemens.',
        url: 'https://joshloughran.com/#work',
        creator: { '@type': 'Person', name: 'Josh Loughran' },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      url: 'https://randomroster.com',
      item: {
        '@type': 'SoftwareApplication',
        name: 'RandomRoster',
        description:
          'Web application for educators to manage student grouping and class rotations.',
        url: 'https://randomroster.com',
        applicationCategory: 'EducationalApplication',
        creator: { '@type': 'Person', name: 'Josh Loughran' },
      },
    },
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Josh Loughran — AI Product Engineer',
  url: 'https://joshloughran.com',
  description:
    'Portfolio of Josh Loughran, AI product engineer specializing in Designcenter NX, marine routing, and full-stack AI prototyping.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const locale = cookieStore.get('locale')?.value || 'en'

  return (
    <html lang={locale} className={`${syne.variable} ${dmSans.variable} ${notoJP.variable} ${notoSC.variable} ${notoKR.variable} ${notoArabic.variable} ${notoDevanagari.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, itemListSchema, websiteSchema]),
          }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmartThemeInit />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
