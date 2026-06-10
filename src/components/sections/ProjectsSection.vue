<script setup lang="ts">
import { ref } from 'vue'
import { siteConfig } from '@/config/site'
import AppSection from '@/components/ui/AppSection.vue'
import AppTag from '@/components/ui/AppTag.vue'

const expandedProject = ref<string | null>(null)

function toggleProject(id: string) {
  expandedProject.value = expandedProject.value === id ? null : id
}
</script>

<template>
  <AppSection id="projects" variant="light" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="mb-16 text-center">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
          Projects
        </p>
        <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Featured Work
        </h2>
        <p class="mx-auto mt-4 max-w-lg text-sm text-neutral-500">
          Real-world e-commerce projects that demonstrate frontend architecture,
          performance optimization, and seamless user experiences.
        </p>
      </div>

      <div class="space-y-6">
        <article
          v-for="project in siteConfig.projects.filter(ar=>!ar.isHidden)"
          :key="project.id"
          class="group cursor-pointer border border-neutral-200 bg-white transition-colors duration-200 hover:border-black"
          :class="{ 'border-black': expandedProject === project.id }"
          @click="toggleProject(project.id)"
        >
          <div class="p-6 md:p-8">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <h3 class="font-display text-xl font-bold tracking-tight md:text-2xl">
                  {{ project.title }}
                </h3>
                <p class="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-500">
                  {{ project.description }}
                </p>
                <a
                  v-if="project.liveUrl"
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.15em] text-neutral-500 transition-colors hover:text-black"
                  @click.stop
                >
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Live Demo
                </a>
              </div>
              <span class="ml-4 text-sm text-neutral-300 transition-transform duration-200 group-hover:text-black" :class="{ 'rotate-45': expandedProject === project.id }">
                +
              </span>
            </div>

            <div class="mt-4 flex flex-wrap gap-2">
              <AppTag v-for="tech in project.technologies" :key="tech" variant="default">
                {{ tech }}
              </AppTag>
            </div>

            <div
              v-if="expandedProject === project.id"
              class="animate-slide-up-sm mt-8 grid gap-8 border-t border-neutral-100 pt-8 md:grid-cols-3"
            >
              <div>
                <h4 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                  Challenges
                </h4>
                <ul class="space-y-2">
                  <li
                    v-for="challenge in project.challenges"
                    :key="challenge"
                    class="text-sm text-neutral-600 before:mr-2 before:text-accent before:content-['—']"
                  >
                    {{ challenge }}
                  </li>
                </ul>
              </div>
              <div>
                <h4 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                  Solutions
                </h4>
                <ul class="space-y-2">
                  <li
                    v-for="solution in project.solutions"
                    :key="solution"
                    class="text-sm text-neutral-600 before:mr-2 before:text-accent before:content-['—']"
                  >
                    {{ solution }}
                  </li>
                </ul>
              </div>
              <div>
                <h4 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                  Results
                </h4>
                <ul class="space-y-2">
                  <li
                    v-for="result in project.results"
                    :key="result"
                    class="text-sm font-medium text-accent before:mr-2 before:content-['—']"
                  >
                    {{ result }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </AppSection>
</template>
