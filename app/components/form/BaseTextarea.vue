<template>
  <FormGroup :label="label" :error="error" :id="id" :required="required">
    <div class="relative">
      <textarea
        :id="id"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :rows="rows"
        :maxlength="maxlength"
        :aria-invalid="!!error"
        @input="e => emit('update:modelValue', e.target.value)"
        @blur="emit('blur', $event)"
        @focus="emit('focus', $event)"
        :class="textareaClass"
      />
      <span
        v-if="maxlength"
        class="absolute bottom-2 right-3 text-xs text-neutral-400 dark:text-neutral-500 pointer-events-none"
      >
        {{ (modelValue ?? '').length }}/{{ maxlength }}
      </span>
    </div>
  </FormGroup>
</template>

<script setup>
import { computed } from 'vue'
import FormGroup from './FormGroup.vue'

const props = defineProps({
  modelValue: String,
  label: String,
  error: String,
  id: { type: String, default: () => `textarea-${Math.random().toString(36).slice(2)}` },
  placeholder: String,
  required: Boolean,
  disabled: Boolean,
  rows: { type: Number, default: 4 },
  maxlength: Number,
})

const emit = defineEmits(['update:modelValue', 'blur', 'focus'])

const textareaClass = computed(() => [
  'w-full rounded-xl border px-4 py-3 text-sm outline-none resize-none',
  'bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white',
  'placeholder:text-neutral-400 dark:placeholder:text-neutral-600',
  'transition-all duration-200',
  props.maxlength ? 'pb-7' : '',
  props.disabled ? 'opacity-50 cursor-not-allowed' : '',
  props.error
    ? 'border-primary focus:border-primary focus:ring-2 focus:ring-primary/20'
    : 'border-secondary/30 dark:border-secondary/20 focus:border-accent focus:ring-2 focus:ring-accent/20',
].join(' '))
</script>