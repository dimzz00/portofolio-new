<script setup lang="ts">
defineProps<{
  href: string
  label: string
  isActive?: boolean
}>()
</script>

<template>
  <a
    :href="href"
    class="text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-200"
    :class="isActive ? 'text-black' : 'text-neutral-400 hover:text-black'"
  >
    {{ label }}
  </a>
</template>
