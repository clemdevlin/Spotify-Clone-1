import type { Metadata, Viewport } from 'next';
import { Figtree } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/library/AppShell';

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s . Spotify Clone',
    default: 'Spotify Clone - Listen on the web',
  },
  description:
    'A pixel-perfect Spotify web player clone built with Next.js 16, Auth.js, Prisma, and the Deezer API.',
  applicationName: 'Spotify Clone',
  authors: [{ name: 'FullStack SaaS Architect' }],
  icons: {
    icon: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#121212',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="bg-black text-white antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
