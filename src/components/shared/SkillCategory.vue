<script setup lang="ts">
import type { Skill } from '@/types'
import AppTag from '@/components/ui/AppTag.vue'

defineProps<{
  name: string
  skills: Skill[]
}>()
</script>

<template>
  <div>
    <h3 class="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
      {{ name }}
    </h3>
    <div class="flex flex-wrap gap-2">
      <AppTag v-for="skill in skills" :key="skill.name" variant="outline">
        {{ skill.name }}
      </AppTag>
    </div>
  </div>
</template>
