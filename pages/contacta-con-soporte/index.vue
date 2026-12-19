<script setup lang="ts">

import Title from '~/components/atoms/title-description/index.vue'
import ContactForm from '~/components/organisms/form/contact/index.vue'

usePageSeo({
  title: 'Contacte al Soporte Técnico de Paginas Profesionales | Asistencia Rápida y Eficiente',
  description: 'Complete nuestro formulario para una resolución rápida de sus problemas.',
  path: '/contacta-con-soporte',
})

</script>

<template>
  <Title
    martinTop
    title="Contacte al Soporte Técnico de Paginas Profesionales"
    description="Para ayudarnos a procesar rápidamente su solicitud, complete todos los campos a continuación." />
  
  <ContactForm />
</template>
