<script setup lang="ts">
import './fill.scss'

type ButtonProps = {
  text: string
  link?: string
  externalLink?: string
  onClick?: (event: MouseEvent) => void
  disabled?: boolean
}

const router = useRouter()

const { text, link, externalLink, onClick, disabled } = defineProps<ButtonProps>()

const handleClick = (event: MouseEvent) => {
  if (link && !disabled) {
    router.push(link)
  }

  if (externalLink && !disabled) {
    window.open(externalLink, '_blank', 'noopener,noreferrer')
  }

  if (onClick && !disabled) {
    onClick(event)
  }
}
</script>

<template>
  <button
    class="fill-btn"
    :class="{ 'btn-disabled': disabled }"
    type="button"
    :disabled="disabled"
    @click="handleClick"
  >
    {{ text }}
  </button>
</template>
