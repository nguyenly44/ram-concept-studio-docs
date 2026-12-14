import Link from 'next/link';
import { basePath } from '@/lib/shared';

const modules = [
  {
    tag: '01 • PROJECT',
    title: 'Paired .cpt + .apex',
    desc: 'Open RAM Concept .cpt as usual — Markups, 2D Rebar, sections, and pending sync edits stay saved in .apex automatically.',
    href: '/docs/apex-project',
    accent: '#0284C7',
  },
  {
    tag: '02 • PT TENDONS',
    title: 'Draw & Edit PT (DT)',
    desc: 'Draw multi-span PT tendons with alternating High/Low cover, then Move, Copy, Align, and Trim with 2-letter Revit shortcuts.',
    href: '/docs/pt-tendons',
    accent: '#EA580C',
  },
  {
    tag: '03 • DETAILING',
    title: 'Component Rebar',
    desc: 'Open the right-side rebar library, drag & drop onto the plan or create custom components, and export JSON ready for Revit.',
    href: '/docs/component-rebar',
    accent: '#7C3AED',
  },
  {
    tag: '04 • SHORTCUTS',
    title: 'Shortcuts & Snaps',
    desc: 'Two-letter Revit shortcuts (DT, MV, CO, AL, TR, SC) plus one-shot object snaps (SE, SM, SI, SC, SP) at your fingertips.',
    href: '/docs/shortcuts',
    accent: '#059669',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-[1060px] flex-1 px-6 pb-24 pt-12">
      {/* FreeHand-inspired Engineering Notebook Hero */}
      <header className="flex flex-col items-center py-8 text-center sm:py-14">
        <h1 className="fh-hero-title">
          From RAM to{' '}
          <em>
            Rpex
            <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="100" cy="50" rx="95" ry="43" />
            </svg>
          </em>
        </h1>

        <p className="font-hand mt-8 text-[clamp(24px,3.2vw,36px)] leading-tight text-[var(--fh-muted)]">
          Rpex Studio — Post-Tensioned Slab Design, Component Rebar &amp; .apex Sidecar
        </p>

        {/* Signature Brush-Underlined Action Links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
          <Link href="/docs" className="fh-action-link">
            <span>Quick Start</span>
            <svg className="fh-stroke" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 10 Q 60 2, 118 8" />
            </svg>
          </Link>
          <Link href="/docs/pt-tendons" className="fh-action-link">
            <span>PT Tendons</span>
            <svg className="fh-stroke" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 8 Q 60 12, 118 6" />
            </svg>
          </Link>
          <Link href="/docs/component-rebar" className="fh-action-link">
            <span>Component Rebar</span>
            <svg className="fh-stroke" viewBox="0 0 140 14" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 10 Q 70 3, 138 9" />
            </svg>
          </Link>
          <Link href="/docs/shortcuts" className="fh-action-link">
            <span>Shortcuts</span>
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
            src={`${basePath}/images/en/mindmap-overview.svg`}
            alt="Rpex Studio Overview Mindmap"
            className="mx-auto w-full rounded-lg"
          />
        </div>
        <figcaption className="font-editorial mt-3 text-center text-[15px] text-[var(--fh-muted)]">
          Figure 1 — The 4 core modules of Rpex Studio connected around your RAM Concept model.
        </figcaption>
      </figure>

      {/* Section 1: Core Modules */}
      <section className="mt-20">
        <h2 className="fh-section-title">
          <span>Core Workflows</span>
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
          <span>Inside the Studio</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link href="/docs/component-rebar" className="fh-paper-card block p-4 transition hover:shadow-md">
            <img
              src={`${basePath}/images/en/ui-component-rebar-panel.svg`}
              alt="Component Rebar Panel UI"
              className="w-full rounded-lg"
            />
            <p className="font-hand mt-3 text-center text-2xl font-bold text-[var(--fh-ink)]">
              Drag &amp; Drop Component Rebar
            </p>
          </Link>

          <Link href="/docs/sections-3d" className="fh-paper-card block p-4 transition hover:shadow-md">
            <img
              src={`${basePath}/images/en/ui-section-3d.svg`}
              alt="2D Section and 3D Solid View"
              className="w-full rounded-lg"
            />
            <p className="font-hand mt-3 text-center text-2xl font-bold text-[var(--fh-ink)]">
              2D Sections &amp; 3D Solid View
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
