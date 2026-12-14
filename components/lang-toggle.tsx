'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

function isEnglishPath(pathname: string) {
  return (
    pathname === '/en' ||
    pathname.startsWith('/en/') ||
    pathname === '/docs/en' ||
    pathname.startsWith('/docs/en/')
  );
}

export function NavQuickLinks() {
  const pathname = usePathname() || '/';
  const isEn = isEnglishPath(pathname);

  return (
    <div className="inline-flex items-center gap-4 text-sm font-medium text-fd-muted-foreground">
      <Link href={isEn ? '/docs/en' : '/docs'} className="transition hover:text-fd-foreground">
        {isEn ? 'Guide' : 'Hướng dẫn'}
      </Link>
      <Link href={isEn ? '/docs/en/shortcuts' : '/docs/shortcuts'} className="transition hover:text-fd-foreground">
        {isEn ? 'Shortcuts' : 'Phím tắt'}
      </Link>
    </div>
  );
}

export function LangToggle() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const isEn = isEnglishPath(pathname);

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
