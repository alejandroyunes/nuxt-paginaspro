<script lang="ts" setup>
import Title from '~/components/atoms/title-description/index.vue'
import SubTitle from '~/components/atoms/subtitle-description/index.vue'
import ButtonsGlowOn from '~/components/atoms/buttons/glow-on/index.vue'
import PortfolioCard from '~/components/organisms/portfolio-card/index.vue'
import { featuredProjects, moreProjects } from '~/data/portfolio'

usePageSeo({
  title: 'Portafolio de Diseño y Desarrollo Web',
  description: 'Sitios web y landing pages que hemos diseñado y desarrollado. Visita cada proyecto en vivo.',
  path: '/portafolio',
  image: '/meta/diseno-web-profesional.webp',
})
</script>

<template>
  <div class="portfolio-page">
    <Title
      class="portfolio-title"
      title="Portafolio"
      description="Sitios web y landing pages que hemos diseñado y desarrollado para empresas y marcas."
    />

    <div class="portfolio-hero-actions">
      <ButtonsGlowOn
        class="portfolio-cta"
        text="Cotiza tu proyecto"
        link="/contacto"
        :active="true"
      />
      <a class="portfolio-hero-link" href="#proyectos">
        Ver proyectos
        <span aria-hidden="true">↓</span>
      </a>
    </div>

    <SubTitle
      title="Proyectos destacados"
      description="Una muestra de nuestro trabajo reciente."
    />

    <section id="proyectos" class="work">
      <div class="container">
        <div class="grid grid--featured">
          <PortfolioCard
            v-for="(project, index) in featuredProjects"
            :key="project.title"
            :project="project"
            :eager="index < 2"
          />
        </div>
      </div>
    </section>

    <SubTitle
      title="Otros proyectos"
      description="Landing pages y aplicaciones con Vue, React y otras herramientas."
    />

    <section class="work">
      <div class="container">
        <div class="grid grid--cases">
          <PortfolioCard
            v-for="project in moreProjects"
            :key="project.title"
            :project="project"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.portfolio-page {
  padding-bottom: 4rem;
}

.portfolio-title {
  :deep(.title) {
    font-size: clamp(2.5rem, 5vw, 2.9rem);
    line-height: 1.15;
  }
}

.portfolio-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px 24px;
  margin-top: 1.5rem;
}

.portfolio-cta {
  min-width: 220px;
}

.portfolio-hero-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 0 6px;
  border-bottom: 1px solid var(--border);
  color: var(--heading);
  font-weight: 800;
  text-decoration: none;

  span {
    display: inline-block;
    transition: transform 0.2s ease;
  }

  &:hover span {
    transform: translateY(3px);
  }
}

.work {
  padding: 2rem 0;
  scroll-margin-top: 110px;
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 20px;
}

.grid {
  display: grid;
  gap: 24px;

  &--featured {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  &--cases {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .grid--cases {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .portfolio-page {
    padding-bottom: 2.5rem;
  }

  .work {
    padding: 1.5rem 0;
  }

  .container {
    padding: 0 16px;
  }

  .grid {
    grid-template-columns: 1fr;

    &--featured,
    &--cases {
      grid-template-columns: 1fr;
    }
  }

  .portfolio-hero-actions {
    flex-direction: column;
    gap: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .portfolio-hero-link span {
    transition: none;
  }

  .portfolio-hero-link:hover span {
    transform: none;
  }
}
</style>
