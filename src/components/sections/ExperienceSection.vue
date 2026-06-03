<script setup lang="ts">
import { siteConfig } from '@/config/site'
import AppSection from '@/components/ui/AppSection.vue'
import TimelineItem from '@/components/shared/TimelineItem.vue'
</script>

<template>
  <AppSection id="experience" variant="light" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="mb-16 text-center">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
          Experience
        </p>
        <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Professional Experience
        </h2>
        <p class="mx-auto mt-4 max-w-lg text-sm text-neutral-500">
          Over 4 years of professional experience in frontend development,
          building responsive and high-performance web applications.
        </p>
      </div>

      <div class="mx-auto max-w-3xl">
        <TimelineItem
          v-for="exp in siteConfig.experiences"
          :key="exp.company"
          :company="exp.company"
          :role="exp.role"
          :duration="exp.duration"
          :location="exp.location"
          :responsibilities="exp.responsibilities"
          :achievements="exp.achievements"
        />
      </div>
    </div>
  </AppSection>
</template>

