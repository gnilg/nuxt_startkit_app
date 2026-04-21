<template>
  <label :class="['flex items-start gap-3 cursor-pointer group', disabled && 'opacity-50 cursor-not-allowed']">
    <div class="relative mt-0.5 shrink-0">
      <input
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        :required="required"
        :aria-invalid="!!error"
        @change="e => emit('update:modelValue', e.target.checked)"
        class="sr-only peer"
      />
      <div :class="[
        'w-5 h-5 rounded-md border-2 transition-all duration-200',
        'flex items-center justify-center',
        modelValue
          ? 'bg-primary border-primary'
          : 'bg-white dark:bg-neutral-900 border-secondary/40 dark:border-secondary/30',
        !disabled && !modelValue && 'group-hover:border-accent',
        error ? 'border-primary' : '',
      ]">
        <svg v-if="modelValue" width="11" height="9" viewBox="0 0 11 9" fill="none">
          <path d="M1 4l3 3 6-6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>

    <div class="space-y-0.5">
      <span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {{ label }}
        <span v-if="required" class="text-primary">*</span>
      </span>
      <p v-if="hint" class="text-xs text-neutral-400 dark:text-neutral-500">{{ hint }}</p>
      <p v-if="error" class="text-xs text-primary flex items-center gap-1"><span>⚠</span> {{ error }}</p>
    </div>
  </label>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
  label: String,
  hint: String,
  error: String,
  required: Boolean,
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue'])
</script>