import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SCHOOL_KEY } from '@/lib/schools';

export const metadata: Metadata = {
  title: { default: 'Space From Three', template: '%s · Space From Three' },
  description: 'A carefully crafted third space for sports. Stories and reels on the UAAP, Gilas, and more.',
};
export const viewport: Viewport = { themeColor: '#f3efde', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* apply the visitor's school colours before anything is drawn */}
        <script dangerouslySetInnerHTML={{ __html: `try{var s=localStorage.getItem('${SCHOOL_KEY}');if(s)document.documentElement.dataset.school=s}catch(e){}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Big+Shoulders+Display:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
