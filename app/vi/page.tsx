import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { basePath } from '@/lib/shared';

const modules = [
  {
    tag: '01 • DỰ ÁN',
    title: 'File .cpt + .apex',
    desc: 'Mở file RAM .cpt như bình thường — mọi Markup, thép 2D, mặt cắt và thay đổi chờ Sync đều tự lưu trong .apex.',
    href: '/docs/vi/apex-project',
    accent: '#0284C7',
  },
  {
    tag: '02 • CÁP PT',
    title: 'Vẽ & Sửa cáp PT (DT)',
    desc: 'Vẽ mới sợi cáp PT nhiều nhịp luân phiên Cao/Thấp, rồi Move, Copy, Align, Trim cực nhanh bằng phím tắt Revit.',
    href: '/docs/vi/pt-tendons',
    accent: '#EA580C',
  },
  {
    tag: '03 • TRIỂN KHAI THÉP',
    title: 'Component Rebar',
    desc: 'Mở thư viện bên phải, kéo thả vào bản vẽ hoặc tự tạo mẫu thép mới, xuất file JSON cho Revit vẽ lại.',
    href: '/docs/vi/component-rebar',
    accent: '#7C3AED',
  },
  {
    tag: '04 • PHÍM TẮT',
    title: 'Phím tắt & Bắt điểm',
    desc: 'Phím tắt 2 chữ cái kiểu Revit (DT, MV, CO, AL, TR, SC) cùng bắt điểm 1 lần (SE, SM, SI, SC, SP).',
    href: '/docs/vi/shortcuts',
    accent: '#059669',
  },
];

export default function VietnameseHomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto w-full max-w-[1060px] flex-1 px-6 pb-24 pt-12">
        {/* FreeHand-inspired Engineering Notebook Hero */}
        <header className="flex flex-col items-center py-8 text-center sm:py-14">
          <h1 className="fh-hero-title">
            Từ RAM đến{' '}
            <em>
              Rpex
              <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
                <ellipse cx="100" cy="50" rx="95" ry="43" />
              </svg>
            </em>
          </h1>

          <p className="font-hand mt-8 text-[clamp(24px,3.2vw,36px)] leading-tight text-[var(--fh-muted)]">
            Rpex Studio — Thiết kế sàn PT, Component Rebar &amp; Tệp dự án .apex
          </p>

          {/* Signature Brush-Underlined Action Links */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
            <Link href="/docs/vi" className="fh-action-link">
              <span>Bắt đầu nhanh</span>
              <svg className="fh-stroke" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 10 Q 60 2, 118 8" />
              </svg>
            </Link>
            <Link href="/docs/vi/pt-tendons" className="fh-action-link">
              <span>Cáp PT</span>
              <svg className="fh-stroke" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 Q 60 12, 118 6" />
              </svg>
            </Link>
            <Link href="/docs/vi/component-rebar" className="fh-action-link">
              <span>Component Rebar</span>
              <svg className="fh-stroke" viewBox="0 0 140 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 10 Q 70 3, 138 9" />
              </svg>
            </Link>
            <Link href="/docs/vi/shortcuts" className="fh-action-link">
              <span>Phím tắt</span>
              <svg className="fh-stroke" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9 Q 60 3, 118 9" />
              </svg>
            </Link>
          </div>
        </header>

        {/* Main Notebook Mindmap Figure */}
        <figure className="mx-auto mt-4 max-w-[960px]">
          <div className="fh-paper-card p-4 sm:p-6">
            <img
              src={`${basePath}/images/mindmap-overview.svg`}
              alt="Mindmap tổng quan Rpex Studio"
              className="mx-auto w-full rounded-lg"
            />
          </div>
          <figcaption className="font-editorial mt-3 text-center text-[15px] text-[var(--fh-muted)]">
            Hình 1 — 4 nhóm chức năng chính của Rpex Studio xoay quanh mô hình RAM Concept.
          </figcaption>
        </figure>

        {/* Section 1: Core Modules */}
        <section className="mt-20">
          <h2 className="fh-section-title">
            <span>Quy trình chính</span>
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {modules.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="fh-paper-card group block p-6 transition duration-150 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="font-mono text-[11px] font-bold tracking-wider" style={{ color: m.accent }}>
                  {m.tag}
                </div>
                <h3 className="font-hand mt-1 text-3xl font-bold text-[var(--fh-ink)] group-hover:text-[var(--fh-brand)]">
                  {m.title}
                </h3>
                <p className="font-editorial mt-2 text-[16.5px] leading-relaxed text-[var(--fh-muted)]">
                  {m.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 2: Visual UI Gallery */}
        <section className="mt-20">
          <h2 className="fh-section-title">
            <span>Bên trong giao diện</span>
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link href="/docs/vi/component-rebar" className="fh-paper-card block p-4 transition hover:shadow-md">
              <img
                src={`${basePath}/images/ui-component-rebar-panel.svg`}
                alt="Giao diện bảng Component Rebar"
                className="w-full rounded-lg"
              />
              <p className="font-hand mt-3 text-center text-2xl font-bold text-[var(--fh-ink)]">
                Kéo thả Component Rebar
              </p>
            </Link>

            <Link href="/docs/vi/sections-3d" className="fh-paper-card block p-4 transition hover:shadow-md">
              <img
                src={`${basePath}/images/ui-section-3d.svg`}
                alt="Giao diện Mặt cắt 2D và 3D"
                className="w-full rounded-lg"
              />
              <p className="font-hand mt-3 text-center text-2xl font-bold text-[var(--fh-ink)]">
                Mặt cắt 2D &amp; Khung nhìn 3D
              </p>
            </Link>
          </div>
        </section>
      </main>
    </HomeLayout>
  );
}
