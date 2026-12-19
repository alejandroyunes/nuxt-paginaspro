<script setup lang="ts">

import Title from '~/components/atoms/title-description/index.vue'
import ContactForm from '~/components/organisms/form/contact/index.vue'

usePageSeo({
  title: 'Comparte tus Ideas | Sugerencias y Comentarios sobre Paginas Profesionales',
  description: 'Ayúdanos a mejorar. Comparte tus sugerencias y comentarios sobre Paginas Profesionales. Tu opinión es valiosa para nosotros y contribuye a nuestro crecimiento continuo.',
  path: '/sugerencias',
})

</script>

<template>
  <Title
    martinTop
    title="Sugerencias"
    description="Envíanos tus sugerencias y comentarios sobre Paginas Profesionales" />
  
  <ContactForm />
</template>
