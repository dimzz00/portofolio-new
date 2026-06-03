<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md'
}>(), {
  variant: 'default',
  size: 'sm',
})

const classes = computed(() => {
  const variants = {
    default: 'bg-neutral-100 text-neutral-700',
    outline: 'border border-neutral-300 text-neutral-600',
  }

  const sizes = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
  }

  return `${variants[props.variant]} ${sizes[props.size]} inline-flex items-center rounded-full font-medium`
})
</script>

<template>
  <span :class="classes">
    <slot />
  </span>
</template>
