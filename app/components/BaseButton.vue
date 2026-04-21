<template>
  <button
    v-bind="$attrs"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5',
      'text-sm font-semibold shadow-md',
      'hover:scale-105 active:scale-100 transition-all duration-200',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100',
      variantClasses,
    ]"
  >
    <i v-if="loading" class="pi pi-spin pi-spinner text-xs" />
    <i v-else-if="icon" :class="`pi pi-${icon} text-xs`" />
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'

const props = defineProps<{
  variant?: Variant
  icon?: string
  loading?: boolean
  disabled?: boolean
}>()

const variants: Record<Variant, string> = {
  primary:   'bg-primary text-white shadow-orange-200/60 hover:bg-orange-600 dark:shadow-orange-900/30',
  secondary: 'bg-gray-100 text-gray-700 border border-gray-200 shadow-gray-100 hover:bg-gray-200',
  danger:    'bg-red-500 text-white shadow-red-200/60 hover:bg-red-600 dark:shadow-red-900/30',
  ghost:     'bg-transparent text-orange-500 hover:bg-orange-50 shadow-none',
}

const variantClasses = computed(() =>
  variants[props.variant ?? 'primary']
)
</script>