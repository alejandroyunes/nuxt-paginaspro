<script setup lang="ts">

import Title from '~/components/atoms/title-description/index.vue'
import ContactForm from '~/components/organisms/form/contact/index.vue'
import { useLoweredContactEarth } from '~/composables/useLoweredContactEarth'

usePageSeo({
  title: 'Contacte al Soporte Técnico de Paginas Profesionales | Asistencia Rápida y Eficiente',
  description: 'Complete nuestro formulario para una resolución rápida de sus problemas.',
  path: '/contacta-con-soporte',
})

useLoweredContactEarth()

</script>

<template>
  <Title
    title="Contacte al Soporte Técnico de Paginas Profesionales"
    description="Para ayudarnos a procesar rápidamente su solicitud, complete todos los campos a continuación." />
  
  <ContactForm />
</template>
