<template>
  <NuxtLink
    :to="props.link"
    :class="[
      'group relative flex items-center gap-3 rounded-xl px-3 py-2.5',
      'text-sm font-medium transition-all duration-200',
      isActive
        ? 'bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white',
    ]"
  >
    <!-- Indicateur actif -->
    <span
      v-if="isActive"
      class="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5
             rounded-full bg-primary"
    />

    <!-- Icône -->
    <span
      class="flex h-5 w-5 flex-shrink-0 items-center justify-center transition-colors duration-200"
      :class="isActive ? 'text-primary' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'"
    >
      <slot name="icon">
        <i v-if="icon" :class="`pi ${icon}`" class="text-base" />
      </slot>
    </span>

    <!-- Label -->
    <span class="flex-1 truncate">{{ label }}</span>

    <!-- Badge notifications -->
    <span
      v-if="badge && badge > 0"
      class="ml-auto flex h-5 min-w-[1.25rem] items-center justify-center
             rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white"
    >
      {{ badge > 99 ? '99+' : badge }}
    </span>
  </NuxtLink>
</template>
<script setup lang="ts">
const props = defineProps<{
  label:  string
  link:   string
  icon?:  string
  badge?: number
}>()

const route = useRoute()

const isActive = computed(() => {
  if (route.path === props.link) return true
  if (props.link !== '/' && route.path.startsWith(props.link + '/')) return true
  return false
})
</script>