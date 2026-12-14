import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RelxMongolia — RELX & WAKA албан ёсны онлайн дэлгүүр',
  description:
    'RelxMongolia (relxmongolia.mn) — RELX Vibe, Essential, Pocket 10000, MagicGo 6000, WAKA Smash2.0, MB6000, Zimo Pouch болон N95 WAKUP албан ёсны дэлгүүр.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
