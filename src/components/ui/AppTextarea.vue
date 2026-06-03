<script setup lang="ts">
const { id, label, placeholder, required = false, error, rows = 4, modelValue } = defineProps<{
  id: string
  label: string
  placeholder?: string
  required?: boolean
  error?: string
  rows?: number
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="group relative">
    <label
      :for="id"
      class="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-neutral-500"
    >
      {{ label }}
      <span v-if="required" class="text-accent">*</span>
    </label>
    <textarea
      :id="id"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :rows="rows"
      class="w-full resize-none border-b border-neutral-300 bg-transparent px-0 py-3 text-sm text-black transition-colors duration-200 placeholder:text-neutral-400 focus:border-black focus:outline-none"
      :class="{ 'border-accent': error }"
      @input="onInput"
    />
    <p v-if="error" class="mt-1 text-xs text-accent">
      {{ error }}
    </p>
  </div>
</template>
