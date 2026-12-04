import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Tessera',
  tagline: 'A fast, local-first notes app for Markdown vaults',
  favicon: 'img/favicon.ico',
  url: 'https://keshwani.io',
  // The site is served at keshwani.io/projects/tessera/ by a proxy that strips the prefix,
  // so the built files sit at the root of build/ while every URL carries the base.
  baseUrl: '/projects/tessera/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  future: { v4: true, faster: true },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          lastVersion: '0.1.0',
          versions: {
            current: { label: '0.2.0 (unreleased)', path: 'next', banner: 'unreleased' },
            '0.1.0': { label: '0.1.0' },
          },
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      { hashed: true, indexBlog: false, docsRouteBasePath: 'docs', highlightSearchTermsOnTargetPage: true },
    ],
  ],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: 'Tessera',
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { type: 'docsVersionDropdown', position: 'right' },
      ],
    },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
  } satisfies Preset.ThemeConfig,
};

export default config;
