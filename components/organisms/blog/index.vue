<script setup lang="ts">
import './blog-list.scss'

type Props = {
  data: {
    id: number
    title: string
    description: string
    url: string
    img: string
    alt: string
  }[]
}

const { data } = defineProps<Props>()

</script>

<template>
  <section class="blog-list">
    <article class="card" v-for="post in data" :key="post.id">
      <NuxtLink class="card-link" :to="`/blog/${post.url}/${post.id}`">
        <div class="image">
          <NuxtPicture
            :src="post.img"
            sizes="xs:370px md:370px"
            format="webp"
            :alt="post.alt"
            loading="lazy"
          />
        </div>

        <div class="content">
          <h2 class="title">{{ post.title }}</h2>
          <p class="description">{{ post.description }}</p>
        </div>
      </NuxtLink>
    </article>
  </section>
</template>
