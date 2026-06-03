<script setup lang="ts">
import type { Project } from '@/types'
import AppTag from '@/components/ui/AppTag.vue'

defineProps<{
  project: Project
}>()
</script>

<template>
  <article class="group border-t border-neutral-200 py-8 transition-colors duration-200 hover:border-black">
    <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div class="flex-1">
        <h3 class="font-display text-xl font-bold tracking-tight md:text-2xl">
          {{ project.title }}
        </h3>
        <p class="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">
          {{ project.description }}
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
          <AppTag v-for="tech in project.technologies" :key="tech">
            {{ tech }}
          </AppTag>
        </div>
      </div>
      <div class="flex shrink-0 gap-4 md:pt-1">
        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-xs font-medium uppercase tracking-[0.15em] text-neutral-400 transition-colors duration-200 hover:text-black"
        >
          Live Site
        </a>
        <a
          v-if="project.sourceUrl"
          :href="project.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-xs font-medium uppercase tracking-[0.15em] text-neutral-400 transition-colors duration-200 hover:text-black"
        >
          Source
        </a>
      </div>
    </div>
  </article>
</template>
