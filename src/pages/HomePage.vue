<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useMeta } from '@/composables'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'

const SkillsSection = defineAsyncComponent(() => import('@/components/sections/SkillsSection.vue'))
const ProjectsSection = defineAsyncComponent(() => import('@/components/sections/ProjectsSection.vue'))
const CaseStudySection = defineAsyncComponent(() => import('@/components/sections/CaseStudySection.vue'))
const ExperienceSection = defineAsyncComponent(() => import('@/components/sections/ExperienceSection.vue'))
const EducationSection = defineAsyncComponent(() => import('@/components/sections/EducationSection.vue'))
const CertificationsSection = defineAsyncComponent(() => import('@/components/sections/CertificationsSection.vue'))
const ContactSection = defineAsyncComponent(() => import('@/components/sections/ContactSection.vue'))

useMeta()
</script>

<template>
  <main>
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <CaseStudySection />
    <ExperienceSection />
    <EducationSection />
    <CertificationsSection />
    <ContactSection />
  </main>
</template>
