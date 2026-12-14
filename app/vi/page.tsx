import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { basePath } from '@/lib/shared';

const cards = [
  {
    title: 'File .cpt + .apex',
    desc: 'Mở file RAM như bình thường — tự lưu Markup, thép, mặt cắt & thay đổi chờ Sync.',
    href: '/docs/vi/apex-project',
    accent: 'border-sky-500/30 hover:border-sky-500',
  },
  {
    title: 'Vẽ & Sửa cáp PT',
    desc: 'Vẽ mới sợi PT (DT), Move, Copy, Align, Trim và sửa cao độ trực tiếp trên mặt cắt.',
    href: '/docs/vi/pt-tendons',
    accent: 'border-orange-500/30 hover:border-orange-500',
  },
  {
    title: 'Component Rebar',
    desc: 'Mở thư viện bên phải, kéo thả hoặc tạo mẫu thép mới, xuất JSON cho Revit vẽ lại.',
    href: '/docs/vi/component-rebar',
    accent: 'border-violet-500/30 hover:border-violet-500',
  },
  {
    title: 'Phím tắt & Bắt điểm',
    desc: 'Tra cứu nhanh 4 nhóm phím tắt 2 chữ cái kiểu Revit và ghi đè bắt điểm 1 lần.',
    href: '/docs/vi/shortcuts',
    accent: 'border-emerald-500/30 hover:border-emerald-500',
  },
];

export default function VietnameseHomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-6 py-10 text-center">
        <h1 className="bg-gradient-to-r from-[#005A9E] via-[#0284C7] to-[#0EA5E9] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          Rpex Studio
        </h1>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/docs/vi"
            className="rounded-lg bg-[#005A9E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1]"
          >
            Bắt đầu nhanh
          </Link>
          <Link
            href="/docs/vi/shortcuts"
            className="rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-semibold text-fd-foreground transition hover:bg-fd-accent"
          >
            Sơ đồ phím tắt
          </Link>
        </div>

        <div className="mt-8 w-full rounded-2xl border border-fd-border bg-fd-card p-3 shadow-sm">
          <img
            src={`${basePath}/images/mindmap-overview.svg`}
            alt="Mindmap tổng quan Rpex Studio"
            className="mx-auto w-full rounded-xl"
          />
        </div>

        <div className="mt-8 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={`rounded-xl border bg-fd-card p-5 transition hover:shadow-md ${c.accent}`}
            >
              <h2 className="text-base font-bold text-fd-foreground">{c.title}</h2>
              <p className="mt-1.5 text-sm text-fd-muted-foreground">{c.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </HomeLayout>
  );
}
