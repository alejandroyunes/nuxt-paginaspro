<script setup>
import { ref } from 'vue'
import './footer.scss'
import FacebookSvg from '~/components/icons/social/FacebookSvg.vue'
import TwitterSvg from '~/components/icons/social/TwitterSvg.vue'
import InstagramSvg from '~/components/icons/social/InstagramSvg.vue'

const currentYear = ref(new Date().getFullYear())

const socialLinks = [
  { icon: FacebookSvg, to: 'https://facebook.com/profile.php?id=61564869706521', label: 'Visítanos en Facebook' },
  { icon: TwitterSvg, to: 'https://twitter.com/paginaspro_co', label: 'Visítanos en Twitter' },
  { icon: InstagramSvg, to: 'https://instagram.com/paginasprofesionales.co', label: 'Visítanos en Instagram' },
]

const navigationLinks = [
  { label: 'Diseño web', to: '/diseno-web' },
  { label: 'Diseño gráfico', to: '/diseno-grafico' },
  { label: 'Marketing SEO', to: '/marketing-en-motores-de-busqueda' },
  { label: 'Redes sociales', to: '/marketing-en-redes-sociales' },
  { label: 'Portafolio', to: '/portafolio' },
  { label: 'Blog', to: '/blog' },
]

</script>

<template>
  <footer class="footer-content">
    <div class="footer-inner">
      <div class="brand">
        <NuxtLink to="/" aria-label="Ir al inicio">
          <NuxtPicture
            class="image image-light"
            src="/logo-footer-light.svg"
            alt="Logo de Páginas Profesionales"
            width="235"
            height="90"
            densities="x1"
            sizes="xs:210px md:210px xl:210px"
            format="svg"
          />
          <NuxtPicture
            class="image image-dark"
            src="/logo-footer.svg"
            alt="Logo de Páginas Profesionales"
            width="235"
            height="90"
            densities="x1"
            sizes="xs:210px md:210px xl:210px"
            format="svg"
          />
        </NuxtLink>
        <p class="description">
          Creamos experiencias digitales que ayudan a las marcas a crecer con estrategia,
          diseño y tecnología.
        </p>
      </div>

      <nav class="footer-navigation" aria-label="Navegación del pie de página">
        <h2 class="title">Explora</h2>
        <ul class="navigation-links">
          <li v-for="link in navigationLinks" :key="link.to">
            <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="footer-contact">
        <h2 class="title">Conversemos</h2>
        <p>¿Tienes un proyecto en mente?</p>
        <NuxtLink class="contact-link" to="/contacto">
          Contáctanos
          <span aria-hidden="true">→</span>
        </NuxtLink>

        <ul class="social-links" aria-label="Redes sociales">
          <li class="item" v-for="socialLink in socialLinks" :key="socialLink.to">
            <NuxtLink :to="socialLink.to" :aria-label="socialLink.label" rel="noopener noreferrer" target="_blank">
              <component :is="socialLink.icon" />
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="copyright">&copy; {{ currentYear }} Páginas Profesionales.</p>
      <NuxtLink to="/sugerencias">Sugerencias</NuxtLink>
      <NuxtLink to="/contacta-con-soporte">Soporte</NuxtLink>
    </div>
  </footer>
</template>
