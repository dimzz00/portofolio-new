<script setup lang="ts">
import { siteConfig } from '@/config/site'
import AppButton from '@/components/ui/AppButton.vue'
import SocialLinks from '@/components/shared/SocialLinks.vue'
</script>

<template>
  <section
    id="hero"
    class="relative flex min-h-screen items-center overflow-hidden"
  >
    <div class="absolute inset-0 bg-gradient-to-b from-neutral-50 to-white" />

    <div class="relative z-10 mx-auto w-full max-w-6xl px-6">
      <div class="max-w-3xl">
        <p class="animate-fade-in text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">
          {{ siteConfig.title }}
        </p>

        <h1
          class="animate-slide-up mt-6 font-display text-5xl font-bold leading-[1.1] tracking-tight text-black md:text-7xl lg:text-8xl"
        >
          {{ siteConfig.name }}
        </h1>

        <p
          class="animate-slide-up animate-delay-100 mt-6 max-w-xl text-base leading-relaxed text-neutral-500 md:text-lg"
        >
          {{ siteConfig.subtitle }}
        </p>

        <div
          class="animate-slide-up animate-delay-200 mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center"
        >
          <AppButton href="#contact" variant="primary" size="md">
            Get in Touch
          </AppButton>
          <AppButton href="#projects" variant="outline" size="md">
            View Projects
          </AppButton>
        </div>

        <div class="animate-slide-up animate-delay-300 mt-16">
          <SocialLinks :links="siteConfig.socials" />
        </div>
      </div>
    </div>

    <div class="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
  </section>
</template>
