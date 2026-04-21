<template>
  <label :class="['flex items-center justify-between gap-4 cursor-pointer group', disabled && 'opacity-50 cursor-not-allowed']">
    <div v-if="label" class="space-y-0.5">
      <span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">{{ label }}</span>
      <p v-if="hint" class="text-xs text-neutral-400 dark:text-neutral-500">{{ hint }}</p>
    </div>

    <div class="relative shrink-0">
      <input
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        @change="e => emit('update:modelValue', e.target.checked)"
        class="sr-only"
      />
      <div :class="[
        'w-11 h-6 rounded-full transition-all duration-200',
        modelValue ? 'bg-primary' : 'bg-neutral-200 dark:bg-neutral-700',
        !disabled && !modelValue && 'group-hover:bg-secondary/40',
      ]">
        <div :class="[
          'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm',
          'transition-transform duration-200',
          modelValue ? 'translate-x-5' : 'translate-x-0',
        ]" />
      </div>
    </div>
  </label>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
  label: String,
  hint: String,
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue'])
</script>