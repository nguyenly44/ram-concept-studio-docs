import type { Metadata } from 'next';
import { Caveat, Inter, Newsreader } from 'next/font/google';
import { Provider } from '@/components/provider';
import { appName, basePath } from '@/lib/shared';
import './global.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-hand',
});

const newsreader = Newsreader({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: {
    default: `${appName} — Engineering Notebook & User Guide`,
    template: `%s | ${appName}`,
  },
  description: 'Rpex Studio visual user guide — PT Slabs, Component Rebar & .apex Project Files',
  icons: {
    icon: `${basePath}/logo.svg`,
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${caveat.variable} ${newsreader.variable} ${inter.className}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen notebook-paper">
        {/* Global SVG rough pencil filter & spectrum brush gradient (FreeHand aesthetic) */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <linearGradient id="rpex-brush" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff8a2a" />
              <stop offset="28%" stopColor="#ff4d8d" />
              <stop offset="62%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#005a9e" />
            </linearGradient>
          </defs>
        </svg>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
