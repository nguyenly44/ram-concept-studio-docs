import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';
import { basePath } from '@/lib/shared';

export function Mindmap({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const fullSrc = src.startsWith('/') ? `${basePath}${src}` : src;
  const isMindmap = src.includes('mindmap-');
  return (
    <figure className={isMindmap ? 'my-6 text-center' : 'my-6 rounded-xl border border-fd-border bg-fd-card/90 p-3 text-center shadow-xs'}>
      <img
        src={fullSrc}
        alt={alt}
        className="mx-auto w-full max-w-4xl rounded-lg"
      />
      {caption && (
        <figcaption className="font-editorial mt-2.5 text-sm text-fd-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex items-center justify-center align-middle -translate-y-[0.08em] rounded-md border border-fd-border border-b-2 bg-fd-muted px-1.5 py-0.5 font-mono text-[0.76em] leading-none font-bold text-fd-foreground">
      {children}
    </kbd>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Mindmap,
    Kbd,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
