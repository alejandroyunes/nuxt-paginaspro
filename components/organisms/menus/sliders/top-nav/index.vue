<script lang="ts" setup>
import './top-nav.scss'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ExitSvg from '@/components/icons/ExitSvg.vue'
import SeoSvg from "~/components/icons/menu/SeoSvg.vue"
import MarketingSvg from "~/components/icons/menu/MarketingSvg.vue"
import GraphicDesignSvg from "~/components/icons/menu/GraphicDesign.vue"
import SupportSvg from "~/components/icons/menu/SupportSvg.vue"
import WebDesignSvg from "~/components/icons/menu/WebDesignSvg.vue"
import SuggestionsSvg from "~/components/icons/menu/SuggestionsSvg.vue"
import AnnouncementsSvg from '~/components/icons/menu/AnnouncementsSvg.vue'
import FacebookSvg from '~/components/icons/social/FacebookSvg.vue'
import TwitterSvg from '~/components/icons/social/TwitterSvg.vue'
import InstagramSvg from '~/components/icons/social/InstagramSvg.vue'
import PortfolioSvg from '~/components/icons/PortfolioSvg.vue'

const props = defineProps<{
  toggle: () => void
  isOpen: boolean | undefined
}>()
const { toggle, isOpen } = props
const closeButton = ref<HTMLButtonElement | null>(null)

const navLinks = [
  {
    title: 'Diseño web',
    link: '/diseno-web',
    icon: WebDesignSvg,
    iconAlt: 'Diseño web'
  },
  {
    title: 'Diseño gráfico',
    link: '/diseno-grafico',
    icon: GraphicDesignSvg,
    iconAlt: 'Diseño gráfico'
  },
  {
    title: 'Marketing de motores de búsqueda',
    link: '/marketing-en-motores-de-busqueda',
    icon: SeoSvg,
    iconAlt: 'Marketing de motores de búsqueda'
  },
  {
    title: 'Marketing de medios sociales',
    link: '/marketing-en-redes-sociales',
    icon: MarketingSvg,
    iconAlt: 'Marketing de medios sociales'
  },
  {
    title: 'Portafolio',
    link: '/portafolio',
    icon: PortfolioSvg,
  },
  {
    title: 'Contacta con soporte',
    link: '/contacta-con-soporte',
      icon: SupportSvg,
    iconAlt: 'Contacta con soporte'
  },
  {
    title: 'Sugerencias',
    link: '/sugerencias',
    icon: SuggestionsSvg,
    iconAlt: 'Sugerencias'
  },
  {
    title: 'Blog',
    link: '/blog',
    icon: AnnouncementsSvg,
    iconAlt: 'Blog'
  },
]

const socialLinks = [
  { icon: FacebookSvg, to: 'https://facebook.com/profile.php?id=61564869706521', label: 'Visítanos en Facebook' },
  { icon: TwitterSvg, to: 'https://twitter.com/paginaspro_co', label: 'Visítanos en Twitter' },
  { icon: InstagramSvg, to: 'https://instagram.com/paginasprofesionales.co', label: 'Visítanos en Instagram' },
]

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.isOpen) {
    toggle()
  }
}

watch(() => props.isOpen, async (open) => {
  if (typeof document === 'undefined') return

  document.body.style.overflow = open ? 'hidden' : ''

  if (open) {
    await nextTick()
    closeButton.value?.focus()
  }
})

onMounted(() => window.addEventListener('keydown', handleKeydown))

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

</script>

<template>

  <div
    id="mobile-navigation"
    role="dialog"
    aria-modal="true"
    aria-label="Menú de navegación"
    :inert="props.isOpen !== true"
    :class="[props.isOpen === undefined ?
     'display-none' : 'top-nav',
     props.isOpen ? 'top-slide-in' : 'top-slide-out']">
    
    <div class="top-nav-header">

      <NuxtLink @click="toggle" to="/" class="top-nav-logo">
        <NuxtPicture
          class="image logo-light"
          src="/logo-footer-light.svg"
          alt="Logo de páginas profesionales"
          width="235"
          height="90"
          densities="x1"
          sizes="xs:146px md:146px xl:146px"
          format="svg"
        />
        <NuxtPicture
          class="image logo-dark"
          src="/logo-footer.svg"
          alt="Logo de páginas profesionales"
          width="235"
          height="90"
          densities="x1"
          sizes="xs:146px md:146px xl:146px"
          format="svg"
        />
      </NuxtLink>

      <button
        ref="closeButton"
        type="button"
        class="animation-exit"
        aria-label="Cerrar menú de navegación"
        @click="toggle"
      >
        <ExitSvg class="exit-icon" aria-hidden="true" />
      </button>
    </div>

    <div class="top-nav-content">

      <nav class="top-nav-list" aria-label="Navegación principal">
        <ul>
          <li v-for="(link, index) in navLinks" :key="index">
            <NuxtLink :to="link.link" class="item" @click="toggle()">
              <component :is="link.icon" class="icon" :alt="link.iconAlt" />
              <p>{{ link.title }}</p>
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="top-nav-contact">

        <p class="contact-tel"><a href="tel:+573147730514">+57 314 773 0514</a></p>
        <p class="contact-email">
          <a href="mailto:j-deiby@hotmail.com">j-deiby@hotmail.com</a>
        </p>

        <ul class="social-links">
          <li class="item" v-for="socialLink in socialLinks" :key="socialLink.to">
            <NuxtLink
              :to="socialLink.to"
              :aria-label="socialLink.label"
              rel="noopener noreferrer"
              target="_blank"
            >
              <component :is="socialLink.icon" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
      </div>

    </div>

  </div>

  <div v-if="props.isOpen" @click="toggle" class="content-bg" aria-hidden="true" />
</template>
