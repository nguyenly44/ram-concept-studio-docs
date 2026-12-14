import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { basePath } from '@/lib/shared';

const cards = [
  {
    title: 'Paired .cpt + .apex',
    desc: 'Open .cpt as usual — Markups, 2D Rebar, sections, and pending sync changes save automatically.',
    href: '/docs/en/apex-project',
    accent: 'border-sky-500/30 hover:border-sky-500',
  },
  {
    title: 'Draw & Edit PT Tendons',
    desc: 'Draw new PT tendons (DT), Move, Copy, Align, Trim, and edit elevations directly in sections.',
    href: '/docs/en/pt-tendons',
    accent: 'border-orange-500/30 hover:border-orange-500',
  },
  {
    title: 'Component Rebar',
    desc: 'Open the right library, drag & drop or create custom rebar components, export JSON for Revit.',
    href: '/docs/en/component-rebar',
    accent: 'border-violet-500/30 hover:border-violet-500',
  },
  {
    title: 'Shortcuts & Snaps',
    desc: 'Quick visual mindmap of 2-letter Revit shortcuts and one-shot object snaps.',
    href: '/docs/en/shortcuts',
    accent: 'border-emerald-500/30 hover:border-emerald-500',
  },
];

export default function EnglishHomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-6 py-12 text-center">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-fd-border bg-fd-card px-4 py-1.5 text-xs font-semibold text-fd-muted-foreground shadow-xs">
          <img src={`${basePath}/logo.svg`} alt="Rpex Studio" width={20} height={20} className="rounded" />
          <span>Rpex Studio — Visual Quick Guide</span>
        </div>

        <h1 className="bg-gradient-to-r from-[#005A9E] via-[#0284C7] to-[#0EA5E9] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          Rpex Studio
        </h1>

        <p className="mt-3 max-w-2xl text-base text-fd-muted-foreground">
          Clear mindmaps, zero clutter — Revit-style PT tendons, drag-and-drop Component Rebar for Revit, and automatic <code className="font-mono font-semibold text-fd-foreground">.apex</code> sidecar files.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/docs/en"
            className="rounded-lg bg-[#005A9E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1]"
          >
            1-Minute Quick Start
          </Link>
          <Link
            href="/docs/en/shortcuts"
            className="rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-semibold text-fd-foreground transition hover:bg-fd-accent"
          >
            Shortcuts Mindmap
          </Link>
        </div>

        <div className="mt-10 w-full rounded-2xl border border-fd-border bg-fd-card p-3 shadow-sm">
          <img
            src={`${basePath}/images/mindmap-overview.svg`}
            alt="Rpex Studio Overview Mindmap"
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
