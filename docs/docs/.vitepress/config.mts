import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Halo Theme Joe6",
  description: "Joe6 Halo theme documentation",
  base: '/theme-Joe6/',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    search: {
      provider: 'local'
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Demo', link: 'https://github.com/oceansuc/oceansuc-halo-theme-joe6' }
    ],

    sidebar: [
      {
        text: '开始',
        items: [
          { text: '介绍', link: '/guide/what-is-joe6' },
        ],
        collapsible: true,
        collapsed: true
      },
      {
        text: '功能',
        items: [
          { text: '自定义标签', link: '/theme-style/custom-labels' },
        ],
        collapsible: true,
        collapsed: true
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/oceansuc/oceansuc-halo-theme-joe6' }
    ],
    editLink: {
      pattern: ({ filePath }) => {
        if (filePath.startsWith('packages/')) {
          return `https://github.com/oceansuc/oceansuc-halo-theme-joe6/tree/main/docs/docs/${filePath}`
        } else {
          return `https://github.com/oceansuc/oceansuc-halo-theme-joe6/tree/main/docs/docs/${filePath}`
        }
      }
    },
    lastUpdated: true
  }
})
