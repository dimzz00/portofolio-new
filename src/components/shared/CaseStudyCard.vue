<script setup lang="ts">
import { ref, computed } from 'vue'
import type { CaseStudyItem } from '@/types'

const props = defineProps<{
  item: CaseStudyItem
  index: number
}>()

const isOpen = ref(false)
const contentId = computed(() => `case-study-${props.index}-content`)

function toggle() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div class="border-b border-neutral-200 last:border-b-0">
    <button
      :id="`case-study-${index}-trigger`"
      :aria-expanded="isOpen"
      :aria-controls="contentId"
      class="flex w-full items-center justify-between py-6 text-left transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
      @click="toggle"
    >
      <span class="text-xs font-medium uppercase tracking-[0.15em]">
        {{ item.feature }}
      </span>
      <span
        class="text-sm transition-transform duration-200"
        :class="{ 'rotate-45': isOpen }"
        aria-hidden="true"
      >
        +
      </span>
    </button>
    <div
      v-if="isOpen"
      :id="contentId"
      role="region"
      :aria-labelledby="`case-study-${index}-trigger`"
      class="animate-slide-up-sm pb-8"
    >
      <div class="grid gap-6 md:grid-cols-2">
        <div>
          <h4 class="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
            Business Problem
          </h4>
          <p class="text-sm leading-relaxed text-neutral-600">
            {{ item.businessProblem }}
          </p>
        </div>
        <div>
          <h4 class="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
            Technical Solution
          </h4>
          <p class="text-sm leading-relaxed text-neutral-600">
            {{ item.technicalSolution }}
          </p>
        </div>
        <div>
          <h4 class="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
            Architecture Decision
          </h4>
          <p class="text-sm leading-relaxed text-neutral-600">
            {{ item.architectureDecision }}
          </p>
        </div>
        <div>
          <h4 class="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
            Performance Consideration
          </h4>
          <p class="text-sm leading-relaxed text-neutral-600">
            {{ item.performanceConsideration }}
          </p>
        </div>
      </div>
      <div class="mt-6">
        <h4 class="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
          Business Impact
        </h4>
        <p class="text-sm font-medium text-accent">
          {{ item.businessImpact }}
        </p>
      </div>
    </div>
  </div>
</template>
