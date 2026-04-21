<template>
  <FormGroup :label="label" :error="error" :id="id" :required="required">
    <div :class="['flex gap-3', vertical ? 'flex-col' : 'flex-row flex-wrap']">
      <label
        v-for="opt in options"
        :key="opt.value"
        :class="[
          'flex items-center gap-2.5 cursor-pointer group',
          opt.disabled && 'opacity-50 cursor-not-allowed'
        ]"
      >
        <div class="relative shrink-0">
          <input
            type="radio"
            :name="id"
            :value="opt.value"
            :checked="modelValue === opt.value"
            :disabled="opt.disabled"
            @change="emit('update:modelValue', opt.value)"
            class="sr-only"
          />
          <div :class="[
            'w-5 h-5 rounded-full border-2 transition-all duration-200 flex items-center justify-center',
            modelValue === opt.value
              ? 'border-primary'
              : 'border-secondary/40 dark:border-secondary/30 group-hover:border-accent',
            error ? 'border-primary' : '',
          ]">
            <div v-if="modelValue === opt.value" class="w-2.5 h-2.5 rounded-full bg-primary" />
          </div>
        </div>

        <div>
          <span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">{{ opt.label }}</span>
          <p v-if="opt.hint" class="text-xs text-neutral-400 dark:text-neutral-500">{{ opt.hint }}</p>
        </div>
      </label>
    </div>
  </FormGroup>
</template>

<script setup>
import FormGroup from './FormGroup.vue'

defineProps({
  modelValue: [String, Number],
  label: String,
  error: String,
  id: { type: String, default: () => `radio-${Math.random().toString(36).slice(2)}` },
  options: { type: Array, default: () => [] }, // [{ label, value, hint?, disabled? }]
  required: Boolean,
  vertical: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue'])
</script>