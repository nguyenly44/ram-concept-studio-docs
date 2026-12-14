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
    default: `${appName} — Hướng dẫn sử dụng`,
    template: `%s | ${appName}`,
  },
  description: 'Tài liệu hướng dẫn trực quan Rpex Studio — Sàn PT, Component Rebar & Tệp .apex',
  icons: {
    icon: `${basePath}/logo.svg`,
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
