<script setup lang="ts">
import Billboard from '~/components/organisms/billboards/billboard-1/index.vue'
import SubTitle from '~/components/atoms/subtitle-description/index.vue'
import BrandDescription from '~/components/organisms/brand-description/index.vue'
import ServiceCards from '~/components/organisms/service-cards/index.vue'
// Icons
import PremiumSvg from '~/components/icons/PremiumSvg.vue'
import ProSvg from '~/components/icons/ProSvg.vue'
import PromoSvg from '~/components/icons/PromoSvg.vue'

usePageSeo({
  title: 'Diseño web profesional para hacer crecer tu negocio',
  description: 'Sitios web personalizados, rápidos y optimizados para convertir visitas en clientes reales.',
  path: '/',
  image: '/meta/inicio-web-profesional.webp',
})

const serviceCards = [
  {
    title: 'Esencial',
    subtitle: 'Marketing en redes sociales',
    price: '$399.999',
    icon: PromoSvg,
    iconAlt: 'Imagen que simboliza el servicio de marketing en redes sociales',
    description: 'Nuestro equipo de expertos en marketing en redes sociales te ayudará a aumentar tus oportunidades de negocio. Enfocándose en clientes potenciales en función de grupos demográficos.',
    buttonText: 'Leer más',
    link: '/marketing-en-redes-sociales'
  },
  {
    title: 'Hosting',
    subtitle: 'Alojamiento web',
    price: '$49.999',
    icon: ProSvg,
    iconAlt: 'Imagen que simboliza el servicio de alojamiento web',
    description: 'Potente alojamiento de sitios web en servidores en la nube de alta calidad de Amazon Web Services, administramos tus sitios web y servidores con alertas de seguridad.',
    buttonText: 'Leer más',
    link: '/alojamiento-web-administrado-cpanel'
  },
  {
    title: 'SEO',
    subtitle: 'Marketing en motores de búsqueda',
    price: '$999.999',
    icon: PremiumSvg,
    iconAlt: 'Imagen que simboliza el servicio de marketing en motores de búsqueda',
    description: 'Utilizamos técnicas white hat para aparecer en los principales motores de búsqueda con nuestro servicio de optimización de motores de búsqueda y marketing de motores de búsqueda.',
    buttonText: 'Leer más',
    link: '/marketing-en-motores-de-busqueda'
  }
]

</script>

<template>
  <Billboard />

  <SubTitle 
    marginTop
    title="Nuestros Planes"
    description="Agencia Colombiana de marketing ofrece soluciones efectivas y personalizadas a empresas de cualquier tamaño." />

  <div class="home-service-cards">
    <ServiceCards :data="serviceCards" />
  </div>

  <BrandDescription />


</template>
