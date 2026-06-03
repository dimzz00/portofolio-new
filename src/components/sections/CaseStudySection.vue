<script setup lang="ts">
import { ref } from 'vue'
import { siteConfig } from '@/config/site'
import AppSection from '@/components/ui/AppSection.vue'
import CaseStudyCard from '@/components/shared/CaseStudyCard.vue'

const expandedCategories = ref<Record<string, boolean>>({
  'ecommerce-architecture': true, // Open by default
})

function toggleCategory(id: string) {
  expandedCategories.value[id] = !expandedCategories.value[id]
}

function getGlobalIndex(catIndex: number, itemIndex: number): number {
  let count = 0
  for (let i = 0; i < catIndex; i++) {
    const category = siteConfig.caseStudies[i]
    if (category) {
      count += category.items.length
    }
  }
  return count + itemIndex
}
</script>

<template>
  <AppSection id="case-study" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="mb-16 text-center">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
          Case Studies
        </p>
        <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Architectural Deep Dives
        </h2>
        <p class="mx-auto mt-4 max-w-2xl text-sm text-neutral-500">
          Explore architectural decisions, engineering solutions, and business impacts
          categorized by system domains.
        </p>
      </div>

      <div class="mx-auto max-w-4xl">
        <div class="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          <div
            v-for="(category, catIndex) in siteConfig.caseStudies"
            :key="category.id"
            class="py-6 first:pt-0 last:pb-0"
          >
            <button
              :id="`category-${category.id}-trigger`"
              :aria-expanded="expandedCategories[category.id]"
              :aria-controls="`category-${category.id}-content`"
              class="flex w-full cursor-pointer items-start justify-between text-left transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              @click="toggleCategory(category.id)"
            >
              <div class="pr-8">
                <h3 class="font-display text-xl font-bold tracking-tight md:text-2xl">
                  {{ category.title }}
                </h3>
                <p
                  v-if="category.description"
                  class="mt-2 text-sm leading-relaxed text-neutral-500"
                >
                  {{ category.description }}
                </p>
              </div>
              <div class="flex items-center gap-4 self-center">
                <span
                  class="hidden text-xs font-medium tracking-wider text-neutral-400 bg-neutral-100 px-3 py-1 rounded-full sm:inline-block whitespace-nowrap"
                >
                  {{ category.items.length }} {{ category.items.length === 1 ? 'Item' : 'Items' }}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  class="h-5 w-5 transform text-neutral-400 transition-transform duration-300"
                  :class="{ 'rotate-180': expandedCategories[category.id] }"
                  aria-hidden="true"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </button>

            <div
              v-if="expandedCategories[category.id]"
              :id="`category-${category.id}-content`"
              role="region"
              :aria-labelledby="`category-${category.id}-trigger`"
              class="animate-slide-up-sm mt-6 border-l-2 border-neutral-100 pl-4 ml-1 md:pl-6"
            >
              <CaseStudyCard
                v-for="(item, itemIndex) in category.items"
                :key="item.feature"
                :item="item"
                :index="getGlobalIndex(catIndex, itemIndex)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppSection>
</template>
