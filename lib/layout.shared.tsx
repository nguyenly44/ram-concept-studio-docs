import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, basePath, gitConfig } from './shared';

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
      { text: 'English', url: '/en' },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
