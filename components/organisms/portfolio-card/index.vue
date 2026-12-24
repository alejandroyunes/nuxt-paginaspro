<script setup lang="ts">
import './portfolio-card.scss'
import LinkSvg from '~/components/icons/LinkSvg.vue'
import GithubSvg from '~/components/icons/Github.vue'
import type { PortfolioProject } from '~/data/portfolio'

const { project, eager = false } = defineProps<{
  project: PortfolioProject
  eager?: boolean
}>()
</script>

<template>
  <article class="portfolio-card">
    <div class="portfolio-card__media">
      <NuxtImg
        :src="project.image"
        :alt="project.imageAlt"
        class="portfolio-card__img"
        width="1200"
        height="750"
        densities="x1"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        decoding="async"
      />
    </div>

    <div class="portfolio-card__content">
      <h3 class="portfolio-card__title">{{ project.title }}</h3>

      <p class="portfolio-card__description">{{ project.description }}</p>

      <ul class="portfolio-card__tech-stack" aria-label="Tecnologías usadas">
        <li v-for="tech in project.technologies" :key="tech" class="portfolio-card__tech">
          {{ tech }}
        </li>
      </ul>

      <div class="portfolio-card__links">
        <a
          :href="project.demo"
          class="portfolio-card__link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Ver demo de ${project.title} (se abre en una pestaña nueva)`"
        >
          <LinkSvg aria-hidden="true" />
          <span>Ver demo</span>
        </a>

        <a
          v-if="project.github"
          :href="project.github"
          class="portfolio-card__link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Ver código fuente de ${project.title} en GitHub (se abre en una pestaña nueva)`"
        >
          <GithubSvg aria-hidden="true" />
          <span>Código fuente</span>
        </a>
      </div>
    </div>
  </article>
</template>
