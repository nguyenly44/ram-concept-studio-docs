import { defineConfig } from 'vitepress'

const base = process.env.VITEPRESS_BASE || '/'

export default defineConfig({
  base,
  title: 'Rpex Studio',
  description: 'Hướng dẫn sử dụng Rpex Studio — Thiết kế sàn PT, Component Rebar & Tệp .apex',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }]],
  lastUpdated: true,
  cleanUrls: true,
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Rpex Studio',
    search: {
      provider: 'local'
    },
    outline: [2, 3]
  },
  locales: {
    root: {
      label: 'Tiếng Việt',
      lang: 'vi-VN',
      themeConfig: {
        nav: [
          { text: 'Bắt đầu', link: '/guide/getting-started' },
          { text: 'Cáp PT', link: '/guide/pt-tendons' },
          { text: 'Component Rebar', link: '/guide/component-rebar' },
          { text: 'Phím tắt', link: '/guide/shortcuts' }
        ],
        sidebar: [
          {
            text: 'Tổng quan & Dự án',
            collapsed: false,
            items: [
              { text: 'Bắt đầu nhanh', link: '/guide/getting-started' },
              { text: 'Tệp .cpt & .apex + Đồng bộ RAM', link: '/guide/apex-project' }
            ]
          },
          {
            text: 'Thiết kế sàn PT & 3D',
            collapsed: false,
            items: [
              { text: 'Vẽ mới & Chỉnh sửa cáp PT', link: '/guide/pt-tendons' },
              { text: 'Mặt cắt 2D & Khung nhìn 3D', link: '/guide/sections-3d' }
            ]
          },
          {
            text: 'Triển khai thép & Báo cáo',
            collapsed: false,
            items: [
              { text: 'Markup & Component Rebar', link: '/guide/component-rebar' },
              { text: 'In ấn & Xuất PDF chuẩn RAM', link: '/guide/printing-reports' }
            ]
          },
          {
            text: 'Tra cứu nhanh',
            collapsed: false,
            items: [
              { text: 'Phím tắt & Bắt điểm (Snap)', link: '/guide/shortcuts' }
            ]
          }
        ],
        docFooter: { prev: 'Trang trước', next: 'Trang tiếp' },
        outlineTitle: 'Mục lục'
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Getting Started', link: '/en/guide/getting-started' },
          { text: 'PT Tendons', link: '/en/guide/pt-tendons' },
          { text: 'Component Rebar', link: '/en/guide/component-rebar' },
          { text: 'Shortcuts', link: '/en/guide/shortcuts' }
        ],
        sidebar: [
          {
            text: 'Overview & Project',
            collapsed: false,
            items: [
              { text: 'Quick Start', link: '/en/guide/getting-started' },
              { text: '.cpt & .apex Sidecar + Sync', link: '/en/guide/apex-project' }
            ]
          },
          {
            text: 'PT Slab & 3D Views',
            collapsed: false,
            items: [
              { text: 'Drawing & Editing PT Tendons', link: '/en/guide/pt-tendons' },
              { text: '2D Sections & 3D Solid View', link: '/en/guide/sections-3d' }
            ]
          },
          {
            text: 'Detailing & Reports',
            collapsed: false,
            items: [
              { text: 'Markup & Component Rebar', link: '/en/guide/component-rebar' },
              { text: 'Printing & Native RAM PDF', link: '/en/guide/printing-reports' }
            ]
          },
          {
            text: 'Reference',
            collapsed: false,
            items: [
              { text: 'Shortcuts & Object Snaps', link: '/en/guide/shortcuts' }
            ]
          }
        ]
      }
    }
  }
})
