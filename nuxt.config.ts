import { defineNuxtConfig } from "nuxt/config"

export default defineNuxtConfig({
  devtools: { enabled: false },
  experimental: {
    defaults: {
      nuxtLink: {
        prefetch: false,
      },
    },
  },
  site: {
    url: 'https://paginasprofesionales.co',
    name: 'Paginas Profesionales',
  },
  modules: [    
  '@formkit/nuxt',
  '@pinia/nuxt',
  '@nuxtjs/seo',
  '@nuxtjs/sitemap',
  '@nuxt/image',
],
app: {
  head: {
    htmlAttrs: { lang: 'es' },
    title: 'Servicios Web Profesionales en Colombia | Páginas Profesionales',
    titleTemplate: '%s',
    link: [
      {
        rel: 'icon',
        type: 'image/x-icon',
        href: '/favicon.ico'
      }
    ],
  },
  rootAttrs: {
    id: 'paginas-profesionales',
  },
},
image: {
  format: ['webp', 'png'],
  screens: {
    xs: 320,
    md: 1024,
    xl: 1280,
  },
},
runtimeConfig: {
  public: {
    gtm: {
      id: process.env.NUXT_PUBLIC_GTM_ID || 'GTM-53GHMHBC',
      enableRouterSync: true,
      ignoredViews: ['homepage'],
      trackOnNextTick: false,
    },
  },
},
  compatibilityDate: "2024-07-11",
})