<script setup lang="ts">
import './default.scss'
import Header from '~/components/organisms/header/index.vue'
import Footer from '~/components/organisms/footer/index.vue'
import SpaceBackground from '~/components/organisms/space-background/index.vue'

const route = useRoute()
const normalizedPath = computed(() => route.path.replace(/\/+$/, '') || '/')
const isGrafico = computed(() => normalizedPath.value === '/diseno-grafico')
const isDisenoWeb = computed(() => normalizedPath.value === '/diseno-web')
const isPortafolio = computed(() => normalizedPath.value === '/portafolio')
const isHome = computed(() => normalizedPath.value === '/')
const isShortContactPage = computed(() => (
  normalizedPath.value === '/contacto'
  || normalizedPath.value === '/sugerencias'
  || normalizedPath.value === '/contacta-con-soporte'
))

onMounted(() => {
  if (typeof window !== 'undefined') {
    const theme = localStorage.getItem('theme')

    if (theme === null) {
      localStorage.setItem('theme', 'dark')
      document.documentElement.setAttribute("data-color-scheme", "dark")
    } else {
      document.documentElement.setAttribute("data-color-scheme", theme === "dark" ? "dark" : "light")
    }
  }
})

useHead({
  htmlAttrs: {
    lang: 'es'
  },
  script: [{
    key: 'initial-color-scheme',
    innerHTML: `(() => { const theme = localStorage.getItem('theme'); document.documentElement.setAttribute('data-color-scheme', theme === null || theme === 'dark' ? 'dark' : 'light') })()`,
  }],
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico'
    },
  ],
})

useSchemaOrg([
  defineWebSite({
    name: 'Paginas Profesionales',
    url: 'https://paginaspro.co',
  }),
  defineOrganization({
    name: 'Paginas Profesionales',
    url: 'https://paginaspro.co',
  }),
])

</script>

<template>
  <div>
    <Header />
    <main class="layout-main" :class="{ 'layout-main--contact-form': isShortContactPage }">
      <!-- Shared animated backdrop; stays fixed while the page scrolls. -->
      <SpaceBackground :class="{ 'space-background--grafico': isGrafico, 'space-background--diseno-web': isDisenoWeb, 'space-background--portfolio': isPortafolio, 'space-background--home': isHome, 'space-background--contact-form': isShortContactPage }" />
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>
