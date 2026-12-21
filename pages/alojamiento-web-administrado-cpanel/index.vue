<script setup lang="ts">
import Title from '~/components/atoms/title-description/index.vue'
import SubTitle from '~/components/atoms/subtitle-description/index.vue'
import IconCards from '~/components/organisms/icon-cards/index.vue'
import ServicesList from '~/components/organisms/services-list/index.vue'
import PostDescription from '~/components/organisms/post-description/index.vue'
import ButtonsGlowOn from '~/components/atoms/buttons/glow-on/index.vue'

import BrowserGear from '~/components/icons/BrowserGear.vue'
import StatisticsUpSvg from '~/components/icons/StatisticsUpSvg.vue'
import OptimizationSvg from '~/components/icons/OptimizationSvg.vue'

usePageSeo({
  title: 'Alojamiento Web Administrado en AWS | Paginas Profesionales',
  description: 'Alojamiento web administrado en servidores en la nube de AWS: configuración, monitoreo, alertas de seguridad y soporte para mantener tu sitio disponible.',
  path: '/alojamiento-web-administrado-cpanel',
})

const features = [
  {
    icon: BrowserGear,
    iconAlt: 'Servidores administrados en la nube',
    title: 'Servidores administrados',
    description: 'Tu sitio se aloja en servidores en la nube de AWS. Nuestro equipo configura, actualiza y monitorea la infraestructura por ti.',
  },
  {
    icon: StatisticsUpSvg,
    iconAlt: 'Rendimiento y disponibilidad del sitio web',
    title: 'Rendimiento y disponibilidad',
    description: 'Vigilamos el funcionamiento de tu sitio y actuamos ante alertas para mantener una experiencia rápida y estable para tus visitantes.',
  },
  {
    icon: OptimizationSvg,
    iconAlt: 'Seguridad y mantenimiento del alojamiento web',
    title: 'Seguridad y soporte',
    description: 'Gestionamos las alertas de seguridad y el mantenimiento técnico, con acompañamiento de nuestro equipo cuando lo necesitas.',
  },
]

const included = [
  { title: 'Servidores en la nube de AWS', iconAlt: 'Servidores en la nube de AWS' },
  { title: 'Administración de tu sitio y servidor', iconAlt: 'Administración de tu sitio y servidor' },
  { title: 'Monitoreo y alertas de seguridad', iconAlt: 'Monitoreo y alertas de seguridad' },
  { title: 'Actualizaciones y mantenimiento técnico', iconAlt: 'Actualizaciones y mantenimiento técnico' },
  { title: 'Configuración de cPanel', iconAlt: 'Configuración de cPanel' },
  { title: 'Soporte técnico especializado', iconAlt: 'Soporte técnico especializado' },
]
</script>

<template>
  <Title
    title="Alojamiento web administrado"
    description="Tu sitio en servidores en la nube de AWS, administrado y protegido por nuestro equipo."
  />

  <IconCards :data="features" />

  <SubTitle
    marginTop
    title="Nos encargamos de la infraestructura"
    description="Tú te concentras en tu negocio; nosotros mantenemos tu sitio disponible, actualizado y protegido."
  />

  <ServicesList :data="included" />

  <PostDescription
    text="Elegir dónde y cómo se aloja tu página web es tan importante como su diseño. Un alojamiento administrado se encarga de la configuración del servidor, las actualizaciones de seguridad y la supervisión constante para que tu sitio funcione sin interrupciones."
    text1="Si ya tienes un sitio web o estás empezando tu proyecto, te ayudamos a migrarlo y a dejar la infraestructura lista para crecer. Nuestro equipo se ocupa de la parte técnica para que tú puedas enfocarte en tus clientes."
  />

  <div class="hosting-cta">
    <ButtonsGlowOn text="Cotiza tu alojamiento" link="/contacto" :active="true" />
  </div>
</template>

<style scoped lang="scss">
.hosting-cta {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}
</style>
