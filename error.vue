<script setup lang="ts">
import './assets/error.scss'
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode || 500)
const isNotFound = computed(() => statusCode.value === 404)
const title = computed(() => (isNotFound.value ? 'Página no encontrada' : 'Algo salió mal'))
const description = computed(() =>
  isNotFound.value
    ? 'No pudimos encontrar la página que buscas. Puede que el enlace haya cambiado o que la página ya no exista.'
    : 'Estamos trabajando para solucionarlo. Intenta de nuevo en unos momentos.',
)

const goHome = () => {
  clearError({ redirect: '/' })
}

useHead({
  title: `${statusCode.value} | Paginas Profesionales`,
  htmlAttrs: { lang: 'es' },
  script: [{
    key: 'initial-color-scheme',
    innerHTML: `(() => { const theme = localStorage.getItem('theme'); document.documentElement.setAttribute('data-color-scheme', theme === null || theme === 'dark' ? 'dark' : 'light') })()`,
  }],
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})
</script>

<template>
  <main class="error-page">
    <p class="error-page-eyebrow">Paginas Profesionales</p>
    <p class="error-page-status" aria-hidden="true">{{ statusCode }}</p>
    <h1 class="error-page-message">{{ title }}</h1>
    <p class="error-page-description">{{ description }}</p>
    <button type="button" class="error-page-action" @click="goHome">
      Volver al inicio
      <span aria-hidden="true">→</span>
    </button>
  </main>
</template>
