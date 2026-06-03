<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  src: string
  alt: string
  width?: number
  height?: number
  loading?: 'lazy' | 'eager'
  objectFit?: 'cover' | 'contain' | 'fill'
}>(), {
  loading: 'lazy',
  objectFit: 'cover',
})

const isLoaded = ref(false)

const objectFitClass = computed(() => ({
  cover: 'object-cover',
  contain: 'object-contain',
  fill: 'object-fill',
}[props.objectFit]))

function onLoad() {
  isLoaded.value = true
}
</script>

<template>
  <div class="overflow-hidden" :style="{ aspectRatio: width && height ? `${width}/${height}` : undefined }">
    <img
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="loading"
      :class="[
        'h-full w-full transition-opacity duration-500',
        objectFitClass,
        isLoaded ? 'opacity-100' : 'opacity-0',
      ]"
      @load="onLoad"
    />
  </div>
</template>
