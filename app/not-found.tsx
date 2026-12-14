'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { basePath } from '@/lib/shared';

export default function NotFound() {
  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes('/guide/')) {
      const target = path
        .replace('/guide/getting-started', '/docs/')
        .replace('/guide/', '/docs/');
      window.location.replace(target);
    }
  }, []);

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <img src={`${basePath}/logo.svg`} alt="Rpex Studio" width={48} height={48} className="mb-4 rounded-xl shadow" />
      <h1 className="text-2xl font-bold text-fd-foreground">Đang chuyển về trang chủ Rpex Studio...</h1>
      <p className="mt-2 text-sm text-fd-muted-foreground">
        Đường dẫn cũ đã được nâng cấp sang cấu trúc <code>/docs/</code> mới trên Fumadocs.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[#005A9E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0369A1]"
        >
          Về trang chủ
        </Link>
        <Link
          href="/docs"
          className="rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-semibold text-fd-foreground hover:bg-fd-accent"
        >
          Mở Tài liệu (/docs)
        </Link>
      </div>
    </main>
  );
}
