<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
  weight?: 'normal' | 'medium' | 'bold'
}>(), {
  as: 'h2',
  size: '2xl',
  weight: 'bold',
})

const sizeClasses = computed(() => ({
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
}[props.size]))

const weightClasses = computed(() => ({
  normal: 'font-normal',
  medium: 'font-medium',
  bold: 'font-bold',
}[props.weight]))
</script>

<template>
  <component :is="as" :class="['tracking-tight', sizeClasses, weightClasses]">
    <slot />
  </component>
</template>
