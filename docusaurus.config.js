// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '苍岚屿',
  tagline: '一方天地，自此入道',
  favicon: 'img/logo-title.png',

  future: { v4: true },
  url: 'https://www.geyino.top',
  baseUrl: '/',
  organizationName: 'aklmed',
  projectName: 'aklmed.github.io',
  onBrokenLinks: 'throw',
  trailingSlash: false,
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  //客户端模块挂载（如果需要动态导航栏等）
  clientModules: [
    './src/clientModules/scrollNavbar.js',
    './src/clientModules/loadingScreen.js', // 【新增】
    './src/clientModules/pageLoadingToast.js', // 【新增】
    './src/clientModules/headRightBtn.js', // 【新增】动态注入按钮的模块
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/AKLMED/aklmed.github.io/tree/main',
          showLastUpdateTime: true, 
          showLastUpdateAuthor: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      "@easyops-cn/docusaurus-search-local",
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      {
        hashed: true,
        language: ["en", "zh"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      lastUpdate: {
        format: 'YYYY-MM-DD HH:mm:ss',
      },
      docs: {
        sidebar: {
          hideable: true,
        },
      },

      // === 公告栏配置 ===
      // announcementBar: {
      //   id: 'announcement-bar',
      //   content: 'We are looking to revamp our docs, please fill <a target="_blank" rel="noopener noreferrer" href="#">this survey</a>',
      //   backgroundColor: '#fafbfc',
      //   textColor: '#091E42',
      //   isCloseable: false,
      // },

      // === 导航栏配置 ===
      navbar: {
        hideOnScroll: false,
        title: '苍岚屿',
        items: [
          { type: 'search', position: 'right' },
          { type: 'doc', docId: 'start', position: 'left', label: '快速开始' },
          { type: 'doc', docId: '/category/玩法百科', position: 'left', label: '玩法百科' },
          { type: 'doc', docId: '/category/常见疑问解答', position: 'left', label: '常见问题' },
          { href: 'https://qm.qq.com/q/aV2iasu7Cw', label: 'QQ群', position: 'left', className: 'navbar-qq-link' },
          {
            href: 'https://afdian.com/a/geyino', // 替换成你真实的链接
            position: 'right', // 放右边
            className: 'navbar-custom-image-btn',
            // 【核心】不要用 div，只用 span 包裹文字，防止手机端渲染崩坏
            html: '<span class="custom-btn-inner"><span class="btn-text-top">可以赞助</span><span class="btn-text-bottom">一杯咖啡嘛？</span></span>',
          },
        ],
      },

      // === 页尾配置 ===
      footer: {
        style: 'dark',
        links: [
          {
            title: '文档',
            items: [
              { label: '玩法百科', to: '/docs/category/玩法百科' },
              { label: '常见问题', to: '/docs/category/常见疑问解答' },
            ]
          },
          {
            title: '社区',
            items: [
              { label: 'QQ群', href: 'https://qm.qq.com/q/BFRlcXDsiY' },
            ],
          },
          {
            title: '帮助',
            items: [
              { label: 'Minecraft官网', to: 'https://www.minecraft.net' },
              { label: 'Minecraft教程', href: 'https://zh.minecraft.wiki' },
            ],
          },
        ],
        copyright: `“Minecraft”以及“我的世界”是 Mojang Synergies AB 的商标。本站与Mojang官方无任何关系，请悉知。<br />Copyright © 2022-${new Date().getFullYear()} Geyino Studio 版权所有`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;