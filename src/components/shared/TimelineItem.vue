<script setup lang="ts">
defineProps<{
  company: string
  role: string
  duration: string
  location?: string
  responsibilities: string[]
  achievements: string[]
}>()
</script>

<template>
  <div class="relative border-l border-neutral-200 pl-8 pb-8 last:pb-0">
    <div class="absolute top-0 left-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-neutral-300 bg-white" />
    <div class="mb-1 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 class="text-sm font-semibold">{{ role }}</h3>
        <p class="text-sm text-neutral-500">{{ company }}</p>
      </div>
      <div class="text-right">
        <span class="text-xs text-neutral-400">{{ duration }}</span>
        <p v-if="location" class="text-xs italic text-neutral-400">{{ location }}</p>
      </div>
    </div>
    <div class="mt-4 space-y-4">
      <div>
        <h4 class="mb-2 text-xs font-medium uppercase tracking-[0.15em] text-neutral-400">
          Responsibilities
        </h4>
        <ul class="space-y-1">
          <li
            v-for="item in responsibilities"
            :key="item"
            class="text-sm text-neutral-600 before:mr-2 before:content-['—']"
          >
            {{ item }}
          </li>
        </ul>
      </div>
      <div v-if="achievements && achievements.length > 0">
        <h4 class="mb-2 text-xs font-medium uppercase tracking-[0.15em] text-neutral-400">
          Achievements
        </h4>
        <ul class="space-y-1">
          <li
            v-for="item in achievements"
            :key="item"
            class="text-sm text-neutral-600 before:mr-2 before:content-['—']"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
