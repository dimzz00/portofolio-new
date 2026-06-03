<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  id?: string
  variant?: 'default' | 'dark' | 'light'
  spacing?: 'sm' | 'md' | 'lg'
}>(), {
  variant: 'default',
  spacing: 'lg',
})

const spacingClasses = computed(() => ({
  sm: 'py-16 md:py-20',
  md: 'py-20 md:py-24',
  lg: 'py-24 md:py-32',
}[props.spacing]))

const variantClasses = computed(() => ({
  default: 'bg-white text-black',
  dark: 'bg-black text-white',
  light: 'bg-neutral-50 text-black',
}[props.variant]))
</script>

<template>
  <section :id="id" :class="[spacingClasses, variantClasses]">
    <slot />
  </section>
</template>
