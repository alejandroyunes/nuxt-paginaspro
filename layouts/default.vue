<script setup lang="ts">
import Header from '~/components/organisms/header/index.vue'
import Footer from '~/components/organisms/footer/index.vue'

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
    <main>
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>
