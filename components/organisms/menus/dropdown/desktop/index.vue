<script setup lang='ts'>
import { onBeforeUnmount, onMounted, ref } from 'vue'

import './menu.scss'
import SeoSvg from '~/components/icons/menu/SeoSvg.vue'
import MarketingSvg from '~/components/icons/menu/MarketingSvg.vue'
import GraphicDesignSvg from '~/components/icons/menu/GraphicDesign.vue'
import SupportSvg from '~/components/icons/menu/SupportSvg.vue'
import ArrowDownSvg from '~/components/icons/ArrowDownSvg.vue'
import WebDesignSvg from '~/components/icons/menu/WebDesignSvg.vue'
import SuggestionsSvg from '~/components/icons/menu/SuggestionsSvg.vue'
import AnnouncementsSvg from '~/components/icons/menu/AnnouncementsSvg.vue'

type MenuKey = 'services' | 'support'

const menuRoot = ref<HTMLElement | null>(null)
const openMenu = ref<MenuKey | null>(null)

const toggleMenu = (menu: MenuKey) => {
  openMenu.value = openMenu.value === menu ? null : menu
}

const closeMenu = () => {
  openMenu.value = null
}

const handlePointerEnter = (event: PointerEvent, menu: MenuKey) => {
  if (event.pointerType === 'touch') return
  openMenu.value = menu
}

const handlePointerLeave = (event: PointerEvent, menu: MenuKey) => {
  if (event.pointerType === 'touch') return
  if (openMenu.value === menu) {
    closeMenu()
  }
}

const handleFocusOut = (event: FocusEvent) => {
  const next = event.relatedTarget as Node | null
  if (!next || !menuRoot.value?.contains(next)) {
    closeMenu()
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

const handlePointerDown = (event: PointerEvent) => {
  if (menuRoot.value && !menuRoot.value.contains(event.target as Node)) {
    closeMenu()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  document.addEventListener('pointerdown', handlePointerDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('pointerdown', handlePointerDown)
})

const servicesLinks = [
  {
    title: 'Diseño web',
    link: '/diseno-web',
    icon: WebDesignSvg,
    iconAlt: 'Diseño web',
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
    iconAlt: 'Marketing en redes sociales'
  }
]

const supportLinks = [
  {
    title: 'Blog',
    link: '/blog',
    icon: AnnouncementsSvg,
    iconAlt: 'Blog'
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
  }
]

const portfolioLinks = [
  {
    title: 'Portafolio',
    link: '/portafolio',
  }
]

</script>

<template>

  <nav ref="menuRoot" class="menu" aria-label="Navegación principal" @focusout="handleFocusOut">
    <ul class="items">

      <li
        class="item"
        :class="{ open: openMenu === 'services' }"
        @pointerenter="handlePointerEnter($event, 'services')"
        @pointerleave="handlePointerLeave($event, 'services')"
      >
        <button
          type="button"
          class="title menu-trigger"
          aria-controls="services-submenu"
          :aria-expanded="openMenu === 'services'"
          @click="toggleMenu('services')"
        >
          Servicios
          <ArrowDownSvg class="icon arrow-icon" aria-hidden="true" />
        </button>

        <ul id="services-submenu" class="sub-items">
          <li v-for="(item, index) in servicesLinks" :key="index" class="sub-item">
            <NuxtLink class="link" :to="item.link" @click="closeMenu">
              <component :is="item.icon" class="icon" aria-hidden="true" />
              <p>{{ item.title }}</p>
            </NuxtLink>
          </li>
        </ul>
      </li>

      <li
        class="item"
        :class="{ open: openMenu === 'support' }"
        @pointerenter="handlePointerEnter($event, 'support')"
        @pointerleave="handlePointerLeave($event, 'support')"
      >
        <button
          type="button"
          class="title menu-trigger"
          aria-controls="support-submenu"
          :aria-expanded="openMenu === 'support'"
          @click="toggleMenu('support')"
        >
          Soporte
          <ArrowDownSvg class="icon arrow-icon" aria-hidden="true" />
        </button>

        <ul id="support-submenu" class="sub-items">
          <li v-for="(item, index) in supportLinks" :key="index" class="sub-item">
            <NuxtLink class="link" :to="item.link" @click="closeMenu">
              <component :is="item.icon" class="icon" aria-hidden="true" />
              <p>{{ item.title }}</p>
            </NuxtLink>
          </li>
        </ul>
      </li>

      <li class="item">
        <NuxtLink class="link" to="/portafolio" @click="closeMenu">
          <h3 class="title">Portafolio</h3>
          <ArrowDownSvg class="icon arrow-icon" aria-hidden="true" />
        </NuxtLink>
      </li>
    </ul>
  </nav>

</template>
