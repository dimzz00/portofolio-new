<script setup lang="ts">
import { computed } from 'vue'
import { siteConfig } from '@/config/site'
import AppSection from '@/components/ui/AppSection.vue'
import SkillCategoryGroup from '@/components/shared/SkillCategory.vue'

const categoryMap = {
  frontend: 'Frontend',
  backend: 'Backend & API',
  architecture: 'Architecture',
  tools: 'Tools & Workflow',
  testing: 'Testing & Quality',
} as const

const categories = computed(() =>
  Object.entries(categoryMap).map(([key, label]) => ({
    label,
    skills: siteConfig.skills.filter((s) => s.category === key),
  })),
)
</script>

<template>
  <AppSection id="skills" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="mb-16 text-center">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
          Skills
        </p>
        <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Technical Expertise
        </h2>
        <p class="mx-auto mt-4 max-w-lg text-sm text-neutral-500">
          Core proficiencies built over 4+ years of professional experience
          in frontend development and full-stack capabilities.
        </p>
      </div>

      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        <div v-for="category in categories" :key="category.label">
          <SkillCategoryGroup :name="category.label" :skills="category.skills" />
        </div>
      </div>
    </div>
  </AppSection>
</template>
