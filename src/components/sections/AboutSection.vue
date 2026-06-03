<script setup lang="ts">
import AppSection from '@/components/ui/AppSection.vue'
</script>

<template>
  <AppSection id="about" variant="light" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="grid gap-16 md:grid-cols-5">
        <div class="md:col-span-2">
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
            About
          </p>
          <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Professional<br />Summary
          </h2>
          <div class="mt-4 h-px w-12 bg-accent" />
        </div>

        <div class="md:col-span-3">
          <p class="text-base leading-relaxed text-neutral-600 md:text-lg">
            Results-driven Frontend Developer with over 4 years of professional experience
            specializing in building responsive, high-performance web applications using
            Vue.js, React.js, and modern CSS frameworks. Adept at translating complex
            requirements into scalable, intuitive user interfaces and optimizing web
            performance.
          </p>

          <p class="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
            Backed by a strong foundation in Computer Engineering and full-stack capabilities
            (Express.js, MongoDB), with a proven track record of delivering impactful solutions
            that enhance user experience and cross-functional collaboration.
          </p>

          <div class="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p class="text-3xl font-bold text-black">4+</p>
              <p class="mt-1 text-xs uppercase tracking-[0.15em] text-neutral-400">
                Years Experience
              </p>
            </div>
            <div>
              <p class="text-3xl font-bold text-black">Vue.js</p>
              <p class="mt-1 text-xs uppercase tracking-[0.15em] text-neutral-400">
                Primary Framework
              </p>
            </div>
            <div>
              <p class="text-3xl font-bold text-black">Full-Stack</p>
              <p class="mt-1 text-xs uppercase tracking-[0.15em] text-neutral-400">
                Capabilities
              </p>
            </div>
            <div>
              <p class="text-3xl font-bold text-black">B.Eng</p>
              <p class="mt-1 text-xs uppercase tracking-[0.15em] text-neutral-400">
                Computer Engineering
              </p>
            </div>
          </div>

          <div class="mt-10">
            <h3 class="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Core Strengths
            </h3>
            <ul class="mt-4 space-y-2">
              <li class="flex items-start gap-3 text-sm text-neutral-600">
                <span class="mt-1.5 h-px w-4 shrink-0 bg-accent" />
                <span>Responsive Web Development &mdash; Building high-performance web applications using Vue.js, React.js, and modern CSS frameworks</span>
              </li>
              <li class="flex items-start gap-3 text-sm text-neutral-600">
                <span class="mt-1.5 h-px w-4 shrink-0 bg-accent" />
                <span>UI/UX Translation &mdash; Translating complex requirements into scalable, intuitive user interfaces</span>
              </li>
              <li class="flex items-start gap-3 text-sm text-neutral-600">
                <span class="mt-1.5 h-px w-4 shrink-0 bg-accent" />
                <span>Performance Optimization &mdash; Optimizing web performance and Core Web Vitals for fast, smooth user experiences</span>
              </li>
              <li class="flex items-start gap-3 text-sm text-neutral-600">
                <span class="mt-1.5 h-px w-4 shrink-0 bg-accent" />
                <span>Cross-functional Collaboration &mdash; Working effectively with teams to deliver feature enhancements and impactful solutions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </AppSection>
</template>
