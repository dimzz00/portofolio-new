<script setup lang="ts">
import { siteConfig } from '@/config/site'
import AppSection from '@/components/ui/AppSection.vue'
</script>

<template>
  <AppSection id="education" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="mb-16 text-center">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
          Education
        </p>
        <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Academic Background
        </h2>
      </div>

      <div class="mx-auto max-w-3xl">
        <div
          v-for="edu in siteConfig.education"
          :key="edu.institution"
          class="border border-neutral-200 p-6 md:p-8"
        >
          <div class="flex flex-col justify-between gap-2 md:flex-row md:items-start">
            <div>
              <h3 class="font-display text-xl font-bold tracking-tight">
                {{ edu.degree }}
              </h3>
              <p class="mt-1 text-sm text-neutral-500">{{ edu.institution }}</p>
            </div>
            <span class="text-xs text-neutral-400">{{ edu.year }}</span>
          </div>
          <div v-if="edu.coursework" class="mt-6">
            <h4 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
              Relevant Coursework
            </h4>
            <ul class="flex flex-wrap gap-3">
              <li
                v-for="course in edu.coursework"
                :key="course"
                class="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600"
              >
                {{ course }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </AppSection>
</template>
