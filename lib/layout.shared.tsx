import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { LangToggle } from '@/components/lang-toggle';
import { appName, basePath } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2.5 font-bold tracking-tight">
          <img
            src={`${basePath}/logo.svg`}
            alt="Rpex Studio"
            width={26}
            height={26}
            className="rounded-md shadow-sm"
          />
          <span>{appName}</span>
        </span>
      ),
    },
    links: [
      { text: 'Hướng dẫn', url: '/docs' },
      { text: 'Phím tắt', url: '/docs/shortcuts' },
      {
        type: 'custom',
        secondary: true,
        children: <LangToggle />,
      },
    ],
  };
}
