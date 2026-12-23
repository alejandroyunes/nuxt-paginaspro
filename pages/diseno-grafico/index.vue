<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import Title from '~/components/atoms/title-description/index.vue'
import Subtitle from '~/components/atoms/subtitle-description/index.vue'
import Services from '~/components/organisms/services-list/index.vue'
import PostDescription from '~/components/organisms/post-description/index.vue'
import ButtonsGlowOn from '~/components/atoms/buttons/glow-on/index.vue'

usePageSeo({
  title: 'Diseño Gráfico Profesional en Colombia',
  description: 'Transforma tu identidad corporativa con nuestro diseño gráfico profesional. Creamos logotipos y materiales publicitarios que comunican eficazmente tus ofertas y destacan entre la competencia.',
  path: '/diseno-grafico',
  image: '/meta/diseno-grafico-profesional.webp',
})

const services = [
  {
    title: 'Diseño de folletos',
    iconAlt: 'Diseño de folletos',
  },
  {
    title: 'Diseño de logotipos e identidad',
    iconAlt: 'Diseño de logotipos e identidad',
  },
  {
    title: 'Boletines informativos y catálogos',
    iconAlt: 'Boletines informativos y catálogos',
  },
  {
    title: 'Diseño de papelería',
    iconAlt: 'Diseño de papelería',
  },
  {
    title: 'Afiches/volantes/postales',
    iconAlt: 'Afiches/volantes/postales',
  },
  {
    title: 'Tarjetas de presentación',
    iconAlt: 'Tarjetas de presentación',
  },
  {
    title: 'Menús de restaurantes',
    iconAlt: 'Menús de restaurantes',
  },
  {
    title: 'Letreros para césped',
    iconAlt: 'Letreros para césped',
  },
  {
    title: 'Banners',
    iconAlt: 'Banners',
  },
  {
    title: 'Carpetas de presentación',
    iconAlt: 'Carpetas de presentación',
  },
  {
    title: 'Tarjetas de felicitación',
    iconAlt: 'Tarjetas de felicitación',
  },
  {
    title: 'Colgadores para puertas',
    iconAlt: 'Colgadores para puertas',
  },
]

const EARTH_CENTER = { x: 1060, y: 300 }
const EARTH_RADIUS = 254
const EARTH_SCALE = 0.62
const EARTH_GAP = 20
const MIN_EARTH_SCALE = 0.35

let stopEarthAnchor: (() => void) | undefined

onMounted(() => {
  const scene = document.querySelector<SVGSVGElement>('.space-background .space-scene')
  const earth = document.querySelector<SVGGElement>('.space-background .space-earth-shift')
  const services = document.querySelector<HTMLElement>('.services-list')

  if (!scene || !earth || !services) return

  let frame = 0

  const update = () => {
    frame = 0

    const svgRect = scene.getBoundingClientRect()
    const servicesRect = services.getBoundingClientRect()
    if (!svgRect.width || !svgRect.height || !servicesRect.width) {
      earth.style.removeProperty('transform')
      return
    }

    const sceneScale = Math.max(svgRect.width / 1600, svgRect.height / 900)
    const margin = svgRect.right - servicesRect.right
    const fitScale = (margin - EARTH_GAP * 2) / (2 * EARTH_RADIUS * sceneScale)
    const scale = Math.min(EARTH_SCALE, fitScale)
    const radius = EARTH_RADIUS * scale * sceneScale
    const minY = svgRect.top + radius + EARTH_GAP
    const maxY = svgRect.bottom - radius - EARTH_GAP

    if (scale < MIN_EARTH_SCALE || minY > maxY) {
      earth.style.removeProperty('transform')
      return
    }

    const x0 = (1600 - svgRect.width / sceneScale) / 2
    const y0 = (900 - svgRect.height / sceneScale) / 2
    const targetX = servicesRect.right + margin / 2
    const targetY = Math.min(
      Math.max(servicesRect.top + servicesRect.height / 2, minY),
      maxY
    )
    const sceneX = (targetX - svgRect.left) / sceneScale + x0
    const sceneY = (targetY - svgRect.top) / sceneScale + y0
    const tx = sceneX - EARTH_CENTER.x * scale
    const ty = sceneY - EARTH_CENTER.y * scale

    earth.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`
  }

  const schedule = () => {
    if (frame) return
    frame = requestAnimationFrame(update)
  }

  const observer = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(schedule)
    : undefined

  observer?.observe(services)
  observer?.observe(scene)
  observer?.observe(document.body)
  window.addEventListener('resize', schedule, { passive: true })
  window.addEventListener('load', schedule)
  schedule()

  stopEarthAnchor = () => {
    if (frame) cancelAnimationFrame(frame)
    window.removeEventListener('resize', schedule)
    window.removeEventListener('load', schedule)
    observer?.disconnect()
    earth.style.removeProperty('transform')
  }
})

onBeforeUnmount(() => {
  stopEarthAnchor?.()
  stopEarthAnchor = undefined
})

</script>

<template>
  <Title
    class="grafico-title"
    title="Diseño Gráfico Profesional"
    description="Creamos y renovamos identidades visuales, piezas publicitarias y material gráfico para que tu marca comunique con claridad y se vea profesional en todos sus canales."
  />

  <Subtitle
    marginTop
    title="Servicios de diseño gráfico"
    description="Estos son algunos de los servicios que podemos crear para tu marca."
  />
  
  <Services :data="services" />

  <Subtitle
    marginTop
    title="Identidad corporativa"
  />

  <PostDescription
    text="Una identidad corporativa sólida ayuda a que tu negocio se distinga de la competencia y comunique sus ofertas de forma clara en todos los medios."
    text1="Podemos crear una identidad completamente nueva desde cero o renovar una imagen que ya se siente cansada u obsoleta, adaptándola a tus canales digitales e impresos."
  />

  <Subtitle
    marginTop
    title="¿Por qué es importante el diseño gráfico?"
  />

  <PostDescription
    text="El diseño gráfico de tu sitio web, logotipo, tarjetas de presentación y publicidad es clave para causar una buena primera impresión."
    text1="Nuestro equipo profesional se encarga de destacar tu negocio y comunicar estratégicamente tus mensajes. No solo mejoramos la apariencia: aseguramos que el diseño sea efectivo para vender tu producto o servicio y te ayude a conectar con tu mercado objetivo."
  />

  <Subtitle
    marginTop
    title="¿Listo para renovar tu imagen?"
    description="Cuéntanos qué necesita tu marca y te ayudamos a definir la identidad visual o las piezas gráficas que mejor se adapten a tu negocio."
  />

  <div class="grafico-cta">
    <ButtonsGlowOn text="Cotiza tu proyecto" link="/contacto" :active="true" />
  </div>
</template>

<style scoped lang="scss">
.grafico-cta {
  display: flex;
  justify-content: center;
  margin: 32px 0 80px;
}

.grafico-title :deep(.description) {
  font-weight: 500;
}
</style>
