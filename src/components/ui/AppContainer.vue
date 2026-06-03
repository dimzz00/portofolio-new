<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  as?: 'section' | 'div' | 'article'
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}>(), {
  as: 'section',
  size: 'lg',
})

const sizeClasses = computed(() => ({
  sm: 'max-w-3xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
}[props.size]))
</script>

<template>
  <component :is="as" :class="['mx-auto w-full px-6', sizeClasses]">
    <slot />
  </component>
</template>
