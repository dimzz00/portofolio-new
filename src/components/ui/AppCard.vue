<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'default' | 'elevated' | 'bordered'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}>(), {
  variant: 'default',
  padding: 'md',
})

const classes = computed(() => {
  const variants = {
    default: 'bg-white',
    elevated: 'bg-white shadow-sm hover:shadow-md transition-shadow duration-300',
    bordered: 'border border-neutral-200 bg-white',
  }

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return `${variants[props.variant]} ${paddings[props.padding]}`
})
</script>

<template>
  <div :class="classes">
    <slot />
  </div>
</template>
