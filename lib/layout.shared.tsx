import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { LangToggle, NavQuickLinks } from '@/components/lang-toggle';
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
      {
        type: 'custom',
        children: <NavQuickLinks />,
      },
      {
        type: 'custom',
        secondary: true,
        children: <LangToggle />,
      },
    ],
  };
}
