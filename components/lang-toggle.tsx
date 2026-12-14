'use client';

import { usePathname, useRouter } from 'next/navigation';

export function LangToggle() {
  const pathname = usePathname() || '/';
  const router = useRouter();

  const isEn =
    pathname === '/en' ||
    pathname.startsWith('/en/') ||
    pathname === '/docs/en' ||
    pathname.startsWith('/docs/en/');

  const toggle = () => {
    let target: string;
    if (isEn) {
      if (pathname === '/en' || pathname === '/en/') {
        target = '/';
      } else if (pathname.startsWith('/docs/en')) {
        target = pathname.replace('/docs/en', '/docs') || '/docs';
      } else {
        target = '/';
      }
    } else {
      if (pathname === '/' || pathname === '') {
        target = '/en';
      } else if (pathname.startsWith('/docs')) {
        target = pathname.replace('/docs', '/docs/en');
      } else {
        target = '/en';
      }
    }
    router.push(target);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      title={isEn ? 'Chuyển sang Tiếng Việt' : 'Switch to English'}
      className="inline-flex h-7 items-center gap-1 rounded-full border border-fd-border bg-fd-card px-2.5 text-xs font-bold text-fd-foreground transition hover:bg-fd-accent cursor-pointer"
    >
      <span className={!isEn ? 'text-[#005A9E] dark:text-sky-400' : 'text-fd-muted-foreground'}>VN</span>
      <span className="text-fd-border">/</span>
      <span className={isEn ? 'text-[#005A9E] dark:text-sky-400' : 'text-fd-muted-foreground'}>EN</span>
    </button>
  );
}
