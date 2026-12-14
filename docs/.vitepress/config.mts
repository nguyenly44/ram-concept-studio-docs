import { defineConfig } from 'vitepress'

const base = process.env.VITEPRESS_BASE || '/'

export default defineConfig({
  base,
  title: 'RAM Concept Hybrid Studio',
  description: 'Hướng dẫn sử dụng RAM Concept Hybrid Studio — Thiết kế sàn PT, Component Rebar & Tự động hóa',
  lastUpdated: true,
  cleanUrls: true,
  themeConfig: {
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
            items: [
              { text: 'Bắt đầu nhanh', link: '/guide/getting-started' },
              { text: 'Tệp .cpt & .apex + Đồng bộ RAM', link: '/guide/apex-project' }
            ]
          },
          {
            text: 'Thiết kế sàn PT & 3D',
            items: [
              { text: 'Vẽ mới & Chỉnh sửa cáp PT', link: '/guide/pt-tendons' },
              { text: 'Mặt cắt 2D & Khung nhìn 3D', link: '/guide/sections-3d' }
            ]
          },
          {
            text: 'Triển khai thép & Báo cáo',
            items: [
              { text: 'Markup & Component Rebar (JSON Revit)', link: '/guide/component-rebar' },
              { text: 'In ấn & Xuất PDF chuẩn RAM', link: '/guide/printing-reports' }
            ]
          },
          {
            text: 'Tra cứu nhanh',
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
            items: [
              { text: 'Quick Start', link: '/en/guide/getting-started' },
              { text: '.cpt & .apex Sidecar + RAM Sync', link: '/en/guide/apex-project' }
            ]
          },
          {
            text: 'PT Slab & 3D Views',
            items: [
              { text: 'Drawing & Editing PT Tendons', link: '/en/guide/pt-tendons' },
              { text: '2D Sections & 3D Solid View', link: '/en/guide/sections-3d' }
            ]
          },
          {
            text: 'Detailing & Reports',
            items: [
              { text: 'Markup & Component Rebar (Revit JSON)', link: '/en/guide/component-rebar' },
              { text: 'Printing & Native RAM PDF Export', link: '/en/guide/printing-reports' }
            ]
          },
          {
            text: 'Reference',
            items: [
              { text: 'Shortcuts & Object Snaps', link: '/en/guide/shortcuts' }
            ]
          }
        ]
      }
    }
  }
})
