<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useUIStore } from '@/stores/uiStore'
import { NAV_ITEMS } from '@/config/constants'

const ui = useUIStore()

function onNavClick() {
  ui.closeMobileNav()
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape' && ui.isMobileNavOpen) {
    ui.closeMobileNav()
  }
}

onMounted(() => window.addEventListener('keydown', handleEscape))
onUnmounted(() => window.removeEventListener('keydown', handleEscape))
</script>

<template>
  <Transition name="mobile-nav">
    <div
      v-if="ui.isMobileNavOpen"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      class="fixed inset-0 z-40 flex items-center justify-center bg-white md:hidden"
    >
      <nav role="navigation" aria-label="Mobile navigation">
        <ul role="list" class="flex flex-col items-center gap-8">
          <li v-for="item in NAV_ITEMS" :key="item.label">
            <a
              :href="item.href"
              class="block text-lg font-medium uppercase tracking-[0.2em] text-black transition-opacity duration-200 hover:opacity-60 focus-visible:opacity-60 focus-visible:outline-none"
              @click="onNavClick"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </Transition>
</template>

<style scoped>
.mobile-nav-enter-active,
.mobile-nav-leave-active {
  transition: opacity 0.3s ease;
}

.mobile-nav-enter-from,
.mobile-nav-leave-to {
  opacity: 0;
}
</style>
