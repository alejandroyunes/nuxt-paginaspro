<script setup lang="ts">
import './service-cards-1.scss'
import { defineAsyncComponent, nextTick, ref, type Component } from 'vue'
import Button from '~/components/atoms/buttons/fill/index.vue'
import LightningSvg from '~/components/icons/LightningSvg.vue'

const ModalServices = defineAsyncComponent(
  () => import('~/components/organisms/modals/services/marketing/index.vue'),
)

type ServiceCardTheme = 'red' | 'green' | 'blue'

type ServiceCard = {
  title: string
  price: string
  icon: Component
  iconAlt: string
  features: {
    text: string
    star?: boolean
  }[]
  cta: string
  theme?: ServiceCardTheme
  badge?: string
  featured?: boolean
}

type ServicesMarketingProps = {
  data: ServiceCard[]
  service: string
  sectionLabel?: string
}

export type Item = ServiceCard

const defaultThemes: ServiceCardTheme[] = ['red', 'green', 'blue']

const props = withDefaults(defineProps<ServicesMarketingProps>(), {
  sectionLabel: 'Planes de servicio',
})

const { data, service, sectionLabel } = props

const selectedItem = ref<Item | null>(null)
const triggerElement = ref<HTMLElement | null>(null)

const openModal = (item: Item, event: MouseEvent) => {
  triggerElement.value = event.currentTarget as HTMLElement | null
  selectedItem.value = item
}

const closeModal = async () => {
  selectedItem.value = null
  await nextTick()
  triggerElement.value?.focus()
}

const themeFor = (item: Item, index: number) =>
  item.theme ?? defaultThemes[index % defaultThemes.length] ?? 'red'

const ctaLabel = (item: Item) =>
  item.cta.toLowerCase().includes(item.title.toLowerCase())
    ? item.cta
    : `${item.cta} plan ${item.title}`
</script>

<template>

  <section class="service-cards-1" :aria-label="sectionLabel">

    <article
      v-for="(item, index) in data"
      :key="item.title"
      class="card"
      :class="[`theme-${themeFor(item, index)}`, { 'card--featured': item.featured }]"
    >

      <header class="heading">

        <span v-if="item.badge" class="badge">
          {{ item.badge }}
        </span>

        <h3 class="title">
          {{ item.title }}
        </h3>

        <span class="subtitle">
          {{ item.price }}
        </span>
      </header>

      <div class="details">

        <component
          :is="item.icon"
          class="image"
          role="img"
          :aria-label="item.iconAlt"
        />

        <ul class="description">

          <li
            v-for="feature in item.features"
            :key="feature.text"
            class="feature"
          >
            <LightningSvg
              v-if="feature.star"
              class="feature-star"
              aria-hidden="true"
            />
            <span v-if="feature.star" class="sr-only">Destacado: </span>
            {{ feature.text }}
          </li>
        </ul>

      </div>

      <Button
        class="cta"
        :text="item.cta"
        :aria-label="ctaLabel(item)"
        @click="openModal(item, $event)"
      />

    </article>

    <ModalServices
      v-if="selectedItem"
      :toggleModal="closeModal"
      :serviceItem="selectedItem.title"
      :service="service"
    />

  </section>

</template>
