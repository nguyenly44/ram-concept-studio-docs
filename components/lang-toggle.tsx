'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

function isVietnamesePath(pathname: string) {
  return (
    pathname === '/vi' ||
    pathname.startsWith('/vi/') ||
    pathname === '/docs/vi' ||
    pathname.startsWith('/docs/vi/')
  );
}

export function NavQuickLinks() {
  const pathname = usePathname() || '/';
  const isVi = isVietnamesePath(pathname);

  return (
    <div className="inline-flex items-center gap-4 text-sm font-medium text-fd-muted-foreground">
      <Link href={isVi ? '/docs/vi' : '/docs'} className="transition hover:text-fd-foreground">
        {isVi ? 'Hướng dẫn' : 'Guide'}
      </Link>
      <Link href={isVi ? '/docs/vi/shortcuts' : '/docs/shortcuts'} className="transition hover:text-fd-foreground">
        {isVi ? 'Phím tắt' : 'Shortcuts'}
      </Link>
    </div>
  );
}

export function LangToggle() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const isVi = isVietnamesePath(pathname);

  const toggle = () => {
    let target: string;
    if (isVi) {
      if (pathname === '/vi' || pathname === '/vi/') {
        target = '/';
      } else if (pathname.startsWith('/docs/vi')) {
        target = pathname.replace('/docs/vi', '/docs') || '/docs';
      } else {
        target = '/';
      }
    } else {
      if (pathname === '/' || pathname === '') {
        target = '/vi';
      } else if (pathname.startsWith('/docs')) {
        target = pathname.replace('/docs', '/docs/vi');
      } else {
        target = '/vi';
      }
    }
    router.push(target);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      title={isVi ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
      className="inline-flex h-7 items-center gap-1 rounded-full border border-fd-border bg-fd-card px-2.5 text-xs font-bold text-fd-foreground transition hover:bg-fd-accent cursor-pointer"
    >
      <span className={!isVi ? 'text-[#005A9E] dark:text-sky-400' : 'text-fd-muted-foreground'}>EN</span>
      <span className="text-fd-border">/</span>
      <span className={isVi ? 'text-[#005A9E] dark:text-sky-400' : 'text-fd-muted-foreground'}>VN</span>
    </button>
  );
}
