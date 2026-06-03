<script setup lang="ts">
import { useUIStore } from '@/stores/uiStore'
import { useScrollSpy } from '@/composables/useScrollSpy'
import { NAV_ITEMS } from '@/config/constants'
import AppNavLink from './AppNavLink.vue'

import logoMe from '@/assets/images/logo_me.png'
import logoMeLong from '@/assets/images/logo_me_long.png'

const ui = useUIStore()
const { activeId } = useScrollSpy()
</script>

<template>
  <header
    role="banner"
    class="fixed top-0 right-0 left-0 z-50 transition-all duration-300"
    :class="
      ui.isScrolled
        ? 'border-b border-neutral-100 bg-white/95 backdrop-blur-sm'
        : 'bg-transparent'
    "
  >
    <nav
      role="navigation"
      aria-label="Main navigation"
      class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
    >
      <a
        href="#"
        class="hidden items-center transition-opacity duration-200 hover:opacity-60 focus-visible:opacity-60 focus-visible:outline-none md:flex"
        aria-label="Go to top"
      >
        <img
          :src="logoMe"
          alt="Dimas Fiqh Puskoaji"
          class="w-auto object-contain md:h-15"
        />
      </a>
      <a
        href="#"
        class="visible flex items-center transition-opacity duration-200 hover:opacity-60 focus-visible:opacity-60 focus-visible:outline-none md:hidden"
        aria-label="Go to top"
      >
        <img
          :src="logoMeLong"
          alt="Dimas Fiqh Puskoaji"
          class="h-auto w-50 object-contain"
        />
      </a>
      <ul role="list" class="hidden items-center gap-8 md:flex">
        <li v-for="item in NAV_ITEMS" :key="item.label">
          <AppNavLink
            :href="item.href"
            :label="item.label"
            :is-active="activeId === item.href.replace('#', '')"
          />
        </li>
      </ul>

      <button
        class="flex flex-col gap-1.5 md:hidden"
        aria-label="Toggle navigation menu"
        aria-expanded="false"
        @click="ui.toggleMobileNav"
      >
        <span
          class="block h-px w-6 bg-black transition-all duration-200"
          :class="{ 'translate-y-[7px] rotate-45': ui.isMobileNavOpen }"
        />
        <span
          class="block h-px w-6 bg-black transition-all duration-200"
          :class="{ 'opacity-0': ui.isMobileNavOpen }"
        />
        <span
          class="block h-px w-6 bg-black transition-all duration-200"
          :class="{ '-translate-y-[7px] -rotate-45': ui.isMobileNavOpen }"
        />
      </button>
    </nav>
  </header>
</template>
