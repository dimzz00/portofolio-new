<script setup lang="ts">
import { siteConfig } from '@/config/site'
import SocialLinks from '@/components/shared/SocialLinks.vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer role="contentinfo" class="border-t border-neutral-100">
    <div class="mx-auto max-w-6xl px-6 py-12">
      <div class="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div class="flex flex-col items-center gap-2 md:items-start">
          <a href="#" class="text-sm font-medium uppercase tracking-[0.2em]">
            DFP
          </a>
          <p class="text-xs text-neutral-400">
            Frontend Developer &mdash; Indonesia
          </p>
        </div>

        <SocialLinks :links="siteConfig.socials" />

        <p class="text-xs text-neutral-400">
          &copy; {{ currentYear }} Dimas Fiqh Puskoaji
        </p>
      </div>
    </div>
  </footer>
</template>
