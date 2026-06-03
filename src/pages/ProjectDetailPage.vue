<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const projectId = route.params.id as string
</script>

<template>
  <section class="min-h-screen">
    <div class="mx-auto max-w-6xl px-6 py-24">
      <h1 class="font-display text-4xl font-bold tracking-tight">
        Project {{ projectId }}
      </h1>
    </div>
  </section>
</template>
