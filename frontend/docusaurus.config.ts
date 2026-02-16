import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'TradeVed',
  tagline: 'Streamlined learning to algo trading for retail traders',
  favicon: 'img/favicon.ico',

  /**
   * Backend base URL used by:
   * - /blog (remote blog)
   * - /blog/:id (remote blog details)
   * - /blog/admin/* (admin portal: login + create)
   * - comments (if you use same backend)
   */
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
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  /**
   * Local plugin that creates /blog and /blog/:id routes from your backend.
   * Make sure this file exists:
   * frontend/plugins/remote-blog/index.js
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

        /**
         * We disable the built-in Docusaurus blog because we are using
         * backend-powered blog routes (/blog) from the plugin above.
         */
        blog: false,

        theme: {
          customCss: './src/css/custom.css',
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
        src: 'img/logo.svg', // make sure this exists under /static/img/
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {to: '/blog', label: 'Blog', position: 'left'},

        // Admin portal inside blog section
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
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus',
            },
            {
              label: 'X',
              href: 'https://x.com/docusaurus',
            },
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