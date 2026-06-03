<script setup lang="ts">
import type { SocialLink } from '@/types'

defineProps<{
  links: SocialLink[]
}>()
</script>

<template>
  <div class="flex items-center gap-6">
    <a
      v-for="link in links"
      :key="link.platform"
      :href="link.url"
      :aria-label="`Visit ${link.platform} profile`"
      target="_blank"
      rel="noopener noreferrer"
      class="text-xs font-medium uppercase tracking-[0.15em] text-neutral-400 transition-colors duration-200 hover:text-black focus-visible:text-black focus-visible:outline-none"
    >
      {{ link.platform }}
    </a>
  </div>
</template>
