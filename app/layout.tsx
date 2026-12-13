import type { Metadata, Viewport } from 'next';
import { Providers } from '@/app/providers';
import './globals.css';

const SITE_URL = 'https://lifeos-somali-yasins-projects-d034f656.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'LifeOS Somali — Maalin wanaagsan, nolol wanaagsan',
    template: '%s · LifeOS Somali',
  },
  description:
    'Qorshaha maalinta, biyo cabista iyo xasuusinno — app-ka nolol maalmeedka ee Soomaalida iyo Bariga Afrika. Daily planner, water tracker and gentle reminders, built for Somali & East African users.',
  applicationName: 'LifeOS Somali',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LifeOS',
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  keywords: [
    'LifeOS',
    'Somali',
    'planner',
    'water tracker',
    'reminders',
    'PWA',
    'Soomaali',
    'qorshe',
    'biyo',
    'xasuusinno',
    'East Africa',
  ],
  authors: [{ name: 'Faratoon', url: 'https://github.com/Faratoon' }],
  creator: 'Faratoon',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'LifeOS Somali — Qorshe, Biyo & Xasuusinno',
    description:
      'Qorshaha maalinta, biyo cabista iyo xasuusinno jilicsan — loogu talagalay Soomaalida iyo Bariga Afrika.',
    url: SITE_URL,
    siteName: 'LifeOS Somali',
    type: 'website',
    locale: 'so_SO',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'LifeOS Somali — Qorshe, Biyo, Xasuusinno',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LifeOS Somali',
    description: 'Qorshe, biyo iyo xasuusinno — maalin kasta.',
    images: ['/og.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#146258',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="so" suppressHydrationWarning>
      <head>
        {/*
          Fonts-ka waxaa laga soo qaataa Google Fonts (runtime).
          Haddii internet maqan yahay, system-ui font ayaa la isticmaalaa (graceful fallback).
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
