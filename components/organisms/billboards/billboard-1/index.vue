<script lang="ts" setup>
import './billboard-1.scss'
import ButtonsGlowOn from '~/components/atoms/buttons/glow-on/index.vue'
import ModalPromo from '~/components/organisms/modals/contact-promo/index.vue'
import SvgsBillboard from '~/components/icons/web-dev.vue'

const isModalOpen = ref(false)

const toggleModal = () => {
  isModalOpen.value = !isModalOpen.value
}

</script>

<template>
  <section class="billboard-1">
    <div class="details">
      <p class="eyebrow">Diseño web + crecimiento digital</p>
      <h1 class="title">
        Convierte visitas en <span>clientes reales.</span>
      </h1>
      <p class="description">
        Creamos sitios rápidos, modernos y diseñados para generar confianza,
        captar oportunidades y hacer crecer tu negocio.
      </p>

      <ul class="benefits" aria-label="Beneficios incluidos">
        <li>Diseño personalizado</li>
        <li>Hosting administrado</li>
        <li>Optimización SEO</li>
      </ul>

      <div class="actions">
        <ButtonsGlowOn
          class="learn-more"
          text="Cotiza tu proyecto"
          :active="true"
          @click="toggleModal"
        />
        <NuxtLink class="portfolio-link" to="/portafolio">
          Ver proyectos
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>

    <div class="visual">
      <div class="visual-badge">
        <strong>Desde $599.000</strong>
        <span>Inversión única</span>
      </div>
      <SvgsBillboard aria-label="Diseño web profesional y crecimiento digital"/>
    </div>

    <ModalPromo v-if="isModalOpen" :toggleModal="toggleModal"/>
  </section>
</template>
