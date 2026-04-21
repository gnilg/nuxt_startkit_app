<template>
  <FormGroup
    :label="label"
    :error="error"
    :id="id"
    :required="required"
  >
    <div class="relative">

      <!-- Icône gauche -->
      <span
        v-if="slots.left"
        class="absolute left-3 top-1/2 -translate-y-1/2"
      >
        <slot name="left" />
      </span>

      <!-- Input -->
      <input
        ref="inputRef"
        :id="id"
        :type="computedType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :autocomplete="autocomplete"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : null"
        @input="onInput"
        @blur="onBlur"
        @focus="onFocus"
        :class="inputClass"
      />

      <!-- Toggle password -->
     <button
      v-if="type === 'password'"
      type="button"
      @click="togglePassword"
      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
    >
      <i :class="!showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'" />
    </button>

      <!-- Icône droite -->
      <span
        v-else-if="slots.right"
        class="absolute right-3 top-1/2 -translate-y-1/2"
      >
        <slot name="right" />
      </span>

    </div>
  </FormGroup>
</template>

<script setup>
import { computed, ref, onMounted, useSlots } from 'vue'
import FormGroup from './FormGroup.vue'

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  error: String,
  id: {
    type: String,
    default: () => `input-${Math.random().toString(36).slice(2)}`
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  required: Boolean,
  disabled: Boolean,
  autocomplete: String,
  autofocus: Boolean
})

const emit = defineEmits(['update:modelValue', 'blur', 'focus'])

const inputRef = ref(null)
const showPassword = ref(false)
const slots = useSlots()

const computedType = computed(() => {
  if (props.type === 'password') {
    return showPassword.value ? 'text' : 'password'
  }
  return props.type
})

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const onInput = (e) => {
  emit('update:modelValue', e.target.value)
}

const onBlur = (e) => {
  emit('blur', e)
}

const onFocus = (e) => {
  emit('focus', e)
}

const inputClass = computed(() => [
  'w-full rounded-xl border px-4 py-3 text-sm outline-none',
  'bg-gray-50 dark:bg-neutral-900 dark:text-white',
  'placeholder:text-gray-400 dark:placeholder:text-secondary/30',
  'transition-all duration-200',

  props.disabled ? 'opacity-50 cursor-not-allowed' : '',
  slots.left ? 'pl-10' : '',
  (slots.right || props.type === 'password') ? 'pr-10' : '',

  props.error
    ? 'border-primary focus:border-primary focus:ring-2 focus:ring-primary/20'
    : 'border-gray-200 dark:border-secondary/20 focus:border-primary focus:ring-1 focus:ring-accent/20',
].join(' '))
</script>