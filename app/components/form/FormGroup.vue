<template>
  <div class="space-y-1.5">
    <label
      v-if="label"
      :for="id"
     class="block text-xs font-semibold uppercase tracking-wider
                     text-gray-500 dark:text-gray-400 mb-1.5"
    >
      {{ label }}
      <span v-if="required" class="text-primary">*</span>
    </label>

    <slot />

    <p v-if="error" class="text-xs text-primary flex items-center gap-1">
      <span>⚠</span> {{ error }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  error: String,
  id: String,
  required: Boolean
})
</script>