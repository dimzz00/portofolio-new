<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  href?: string
  type?: 'button' | 'submit'
}>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  type: 'button',
})

const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

const sizeClasses = computed(() => ({
  sm: 'px-4 py-2 text-xs tracking-widest uppercase',
  md: 'px-6 py-3 text-sm tracking-widest uppercase',
  lg: 'px-8 py-4 text-sm tracking-widest uppercase',
}[props.size]))

const variantClasses = computed(() => ({
  primary: 'bg-black text-white hover:bg-neutral-800',
  secondary: 'bg-accent text-white hover:bg-accent-dark',
  outline: 'border border-black bg-transparent text-black hover:bg-black hover:text-white',
  ghost: 'bg-transparent text-black hover:bg-neutral-100',
}[props.variant]))
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :class="[baseClasses, sizeClasses, variantClasses]"
    :target="href.startsWith('http') ? '_blank' : undefined"
    :rel="href.startsWith('http') ? 'noopener noreferrer' : undefined"
  >
    <span v-if="loading" class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
    <slot />
  </a>
  <button
    v-else
    :type="type"
    :disabled="disabled || loading"
    :class="[baseClasses, sizeClasses, variantClasses]"
  >
    <span v-if="loading" class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
    <slot />
  </button>
</template>
