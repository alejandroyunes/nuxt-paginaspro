<script lang="ts" setup>
import './header.scss'
import { nextTick, ref, watch } from 'vue'
import { setDarkMode } from '~/utils/utils'

import SliderTopNav from '~/components/organisms/menus/sliders/top-nav/index.vue'
import Dropdown from '~/components/organisms/menus/dropdown/desktop/index.vue'
import SunSvg from '~/components/icons/header/SunSvg.vue'
import MoonSvg from '~/components/icons/header/MoonSvg.vue'
import ButtonsGlowOn from '~/components/atoms/buttons/glow-on/index.vue'

import HamburgerVerticalSvg from '~/components/icons/header/HamburgerSvg.vue'

const isSliderTopNavOpen = ref<boolean | undefined>(undefined)
const isDarkMode = ref(false)
const hamburgerButton = ref<HTMLButtonElement | null>(null)

onMounted(() => {
  const theme = localStorage.getItem('theme')
  isDarkMode.value = theme === null || theme === 'dark'
})

const handleTheme = () => {
  isDarkMode.value = !isDarkMode.value
  setDarkMode(isDarkMode.value)
}

const toggleSliderTopNav = () => {
  isSliderTopNavOpen.value = !isSliderTopNavOpen.value
}

watch(isSliderTopNavOpen, async (open, wasOpen) => {
  if (!open && wasOpen) {
    await nextTick()
    hamburgerButton.value?.focus()
  }
})

</script>

<template>

  <header class="header">

    <div class="container">
      <NuxtLink to="/" class="logo">
        <NuxtPicture
          class="logo-light"
          src="/logo-footer-light.svg"
          alt="Logo de páginas profesionales"
          width="235"
          height="90"
          densities="x1"
          sizes="xs:146px md:146px xl:146px"
          format="svg"
        />
        <NuxtPicture
          class="logo-dark"
          src="/logo-footer.svg"
          alt="Logo de páginas profesionales"
          width="235"
          height="90"
          densities="x1"
          sizes="xs:146px md:146px xl:146px"
          format="svg"
        />
      </NuxtLink>

      <div class="details">

        <button
          type="button"
          class="dark-mode-icons"
          :aria-label="isDarkMode ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
          :title="isDarkMode ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
          @click="handleTheme"
        >
          <MoonSvg v-if="!isDarkMode" class="icon sun" aria-hidden="true" />
          <SunSvg v-else class="icon moon" aria-hidden="true" />
        </button>

        <Dropdown class="desktop-only" />
        <ButtonsGlowOn text="Contacto" link="/contacto" class="contact-button desktop-only" aria-label="Ir a la sección de contacto" />

        <button
          ref="hamburgerButton"
          type="button"
          class="hamburger-menu mobile-only"
          aria-label="Abrir menú de navegación"
          aria-controls="mobile-navigation"
          :aria-expanded="isSliderTopNavOpen === true"
          @click="toggleSliderTopNav"
        >
          <HamburgerVerticalSvg class="icon" aria-hidden="true" />
        </button>

        <SliderTopNav :toggle="toggleSliderTopNav" :isOpen="isSliderTopNavOpen" />
      </div>
    </div>
    
  </header>

</template>
