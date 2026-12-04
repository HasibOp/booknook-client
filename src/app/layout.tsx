import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import { themeScript } from '@/lib/theme';
import Providers from '@/providers/Providers';
import './globals.css';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'BookNook | Home',
    template: 'BookNook | %s',
  },
  description:
    'BookNook is a small online library where you can add, borrow and return books.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      data-theme='booknook'
      suppressHydrationWarning
      className={`${archivo.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className='flex min-h-full flex-col'>
        <Providers>
          <a
            href='#main'
            className='btn btn-primary btn-sm fixed top-3 left-3 z-50 -translate-y-20 focus:translate-y-0'
          >
            Skip to content
          </a>
          <Navbar />
          <main id='main' className='flex flex-1 flex-col'>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
