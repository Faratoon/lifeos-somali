import type { Metadata, Viewport } from 'next';
import { Providers } from '@/app/providers';
import './globals.css';

export const metadata: Metadata = {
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
  openGraph: {
    title: 'LifeOS Somali',
    description: 'Qorshe, biyo, iyo xasuusinno — maalin kasta.',
    type: 'website',
    locale: 'so_SO',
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
