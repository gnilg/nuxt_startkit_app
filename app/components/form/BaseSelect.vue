<template>
  <FormGroup :label="label" :error="error" :id="id" :required="required">
    <div class="relative">
      <select
        :id="id"
        :value="modelValue"
        :disabled="disabled"
        :required="required"
        :aria-invalid="!!error"
        @change="e => emit('update:modelValue', e.target.value)"
        :class="selectClass"
      >
        <option v-if="placeholder" value="" disabled :selected="!modelValue">
          {{ placeholder }}
        </option>
        <option
          v-for="opt in options"
          :key="opt.value"
          :value="opt.value"
          :disabled="opt.disabled"
        >
          {{ opt.label }}
        </option>
      </select>

      <!-- Chevron -->
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>
  </FormGroup>
</template>

<script setup>
import { computed } from 'vue'
import FormGroup from './FormGroup.vue'

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  error: String,
  id: { type: String, default: () => `select-${Math.random().toString(36).slice(2)}` },
  placeholder: String,
  options: { type: Array, default: () => [] }, // [{ label, value, disabled? }]
  required: Boolean,
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue'])

const selectClass = computed(() => [
  'w-full appearance-none rounded-xl border px-4 py-3 pr-10 text-sm outline-none',
  'bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white',
  'transition-all duration-200',
  props.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
  props.error
    ? 'border-primary focus:border-primary focus:ring-2 focus:ring-primary/20'
    : 'border-secondary/30 dark:border-secondary/20 focus:border-accent focus:ring-2 focus:ring-accent/20',
].join(' '))
</script>