import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'TradeVed',
  tagline: 'Streamlined learning to algo trading for retail traders',
  favicon: 'img/favicon.ico',

  customFields: {
    apiBaseUrl: 'http://localhost:8000',
  },

  future: {
    v4: true,
  },

  url: 'https://your-docusaurus-site.example.com',
  baseUrl: '/',

  organizationName: 'atul-k-70911',
  projectName: 'TradeVed-Docs-Blogs',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  /**
   * ✅ Only keep your backend-powered blog routes plugin
   * (Removed Tailwind PostCSS plugin)
   */
  plugins: [
    [
      require.resolve('./plugins/remote-blog'),
      {
        apiBaseUrl: 'http://localhost:8000',
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },

        // built-in blog disabled (you use backend-powered blog)
        blog: false,

        theme: {
            customCss: [
    './src/css/custom.css',
    './src/css/uiw-mdeditor.css',
    './src/css/uiw-markdown.css',
  ],
          
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'TradeVed',
      logo: {
        alt: 'TradeVed',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/blog/admin/login', label: 'Admin', position: 'right'},
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [{label: 'Intro', to: '/docs/intro'}],
        },
        {
          title: 'Community',
          items: [
            {label: 'Stack Overflow', href: 'https://stackoverflow.com/questions/tagged/docusaurus'},
            {label: 'Discord', href: 'https://discordapp.com/invite/docusaurus'},
            {label: 'X', href: 'https://x.com/docusaurus'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'Blog', to: '/blog'},
            {label: 'GitHub', href: 'https://github.com/atul-k-70911/TradeVed-Docs-Blogs'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} TradeVed. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;