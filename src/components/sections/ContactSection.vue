<script setup lang="ts">
import { computed } from 'vue'
import { useContactStore } from '@/stores/contactStore'
import { validateContactForm } from '@/lib/validators'
import { siteConfig } from '@/config/site'
import AppSection from '@/components/ui/AppSection.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppTextarea from '@/components/ui/AppTextarea.vue'
import AppButton from '@/components/ui/AppButton.vue'
import SocialLinks from '@/components/shared/SocialLinks.vue'

const contact = useContactStore()

const errors = computed(() => {
  if (contact.isSubmitted) return {}
  const result = validateContactForm(contact.form)
  return result.errors
})

function handleSubmit() {
  const result = validateContactForm(contact.form)
  if (!result.valid) return
  contact.submitForm()
}
</script>

<template>
  <AppSection id="contact" spacing="lg">
    <div class="mx-auto max-w-6xl px-6">
      <div class="mb-16 text-center">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
          Contact
        </p>
        <h2 class="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Get in Touch
        </h2>
        <p class="mx-auto mt-4 max-w-lg text-sm text-neutral-500">
          Interested in collaborating or have a role that fits my expertise?
          I&rsquo;d love to hear from you.
        </p>
      </div>

      <div class="mx-auto grid max-w-5xl gap-12 md:grid-cols-5">
        <div class="md:col-span-2">
          <div class="space-y-8">
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                Location
              </h3>
              <p class="mt-2 text-sm text-neutral-600">
                {{ siteConfig.location }}
              </p>
            </div>
            <div v-if="siteConfig.phone">
              <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                Phone
              </h3>
              <a
                :href="'tel:' + siteConfig.phone"
                class="mt-2 block text-sm text-neutral-600 underline underline-offset-4 transition-colors duration-200 hover:text-black"
              >
                {{ siteConfig.phone }}
              </a>
            </div>
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                Email
              </h3>
              <a
                :href="'mailto:' + siteConfig.email"
                class="mt-2 block text-sm text-neutral-600 underline underline-offset-4 transition-colors duration-200 hover:text-black"
              >
                {{ siteConfig.email }}
              </a>
            </div>
            <div>
              <h3 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                Social
              </h3>
              <SocialLinks :links="siteConfig.socials" />
            </div>
          </div>
        </div>

        <div class="md:col-span-3">
          <div v-if="contact.isSubmitted" class="flex min-h-[300px] items-center justify-center">
            <div class="text-center">
              <p class="text-5xl text-accent">&#10003;</p>
              <h3 class="font-display mt-4 text-xl font-bold">Message Sent</h3>
              <p class="mt-2 text-sm text-neutral-500">
                Thank you for reaching out. I&rsquo;ll get back to you soon.
              </p>
              <AppButton variant="outline" size="sm" class="mt-6" @click="contact.resetForm()">
                Send Another
              </AppButton>
            </div>
          </div>

          <form v-else novalidate class="space-y-8" aria-label="Contact form" @submit.prevent="handleSubmit">
            <AppInput
              id="name"
              label="Name"
              placeholder="Your name"
              :model-value="contact.form.name"
              :error="errors.name"
              required
              @update:model-value="contact.form.name = $event"
            />
            <AppInput
              id="email"
              label="Email"
              type="email"
              placeholder="your@email.com"
              :model-value="contact.form.email"
              :error="errors.email"
              required
              @update:model-value="contact.form.email = $event"
            />
            <AppInput
              id="subject"
              label="Subject"
              placeholder="What is this regarding?"
              :model-value="contact.form.subject"
              :error="errors.subject"
              required
              @update:model-value="contact.form.subject = $event"
            />
            <AppTextarea
              id="message"
              label="Message"
              placeholder="Tell me about your project or opportunity..."
              :model-value="contact.form.message"
              :error="errors.message"
              :rows="5"
              required
              @update:model-value="contact.form.message = $event"
            />
            <div class="flex items-center justify-between">
              <p v-if="contact.error" class="text-xs text-accent">{{ contact.error }}</p>
              <AppButton
                variant="primary"
                size="md"
                type="submit"
                :loading="contact.isSubmitting"
              >
                Send Message
              </AppButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  </AppSection>
</template>
