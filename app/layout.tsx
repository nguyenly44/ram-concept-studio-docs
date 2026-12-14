import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Provider } from '@/components/provider';
import { appName, basePath } from '@/lib/shared';
import './global.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
});

export const metadata: Metadata = {
  title: {
    default: `${appName} — User Guide`,
    template: `%s | ${appName}`,
  },
  description: 'Rpex Studio visual user guide — PT Slabs, Component Rebar & .apex Project Files',
  icons: {
    icon: `${basePath}/logo.svg`,
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
