<script setup lang="ts">
import Title from '~/components/atoms/title-description/index.vue'
import ContactForm from '~/components/organisms/form/contact/index.vue'
usePageSeo({
  title: 'Contacto de Páginas Profesionales',
  description: 'Conecta con nosotros para obtener más información sobre nuestros servicios.',
  path: '/contacto',
})

</script>

<template>
  <Title
    martinTop
    title="Contacto"
    description="Contáctanos para obtener más información sobre nuestros servicios." />
    
  <ContactForm />
</template>
