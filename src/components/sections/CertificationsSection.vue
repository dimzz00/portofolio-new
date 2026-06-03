<script setup lang="ts">
import { siteConfig } from '@/config/site'
import AppSection from '@/components/ui/AppSection.vue'
</script>

<template>
  <AppSection v-if="siteConfig.certifications.length > 0" id="certifications" variant="light" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="mb-16 text-center">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
          Certifications
        </p>
        <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Professional Credentials
        </h2>
      </div>

      <div class="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        <div
          v-for="cert in siteConfig.certifications"
          :key="cert.name"
          class="border border-neutral-200 bg-white p-6 transition-colors duration-200 hover:border-black"
        >
          <h3 class="text-sm font-semibold">{{ cert.name }}</h3>
          <p class="mt-1 text-xs text-neutral-500">{{ cert.issuer }}</p>
          <p class="mt-2 text-xs text-neutral-400">{{ cert.date }}</p>
        </div>
      </div>
    </div>
  </AppSection>
</template>
