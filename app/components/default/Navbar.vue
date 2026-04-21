<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:bg-neutral-900/95 dark:border-neutral-800'
        : 'bg-transparent'
    ]"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">

      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <div class="flex h-9 w-9 items-center justify-center rounded-xl
                    bg-primary text-white font-black text-lg shadow-md
                    group-hover:scale-105 transition-transform duration-200">
          R
        </div>
        <span class="text-lg font-bold tracking-tight">Restoza</span>
      </NuxtLink>

      <!-- Nav Desktop -->
      <nav class="hidden md:flex items-center gap-1 text-sm font-medium">
        <a
          v-for="link in navLinks"
          :key="link.href"
          href="#"
          @click.prevent="scrollToSection(link.href)"
          :class="[
            'relative px-4 py-2 rounded-lg transition-all duration-200',
            activeSection === link.href
              ? 'text-orange-600 dark:text-orange-400'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-neutral-800'
          ]"
        >
          {{ link.label }}
          <span
            v-if="activeSection === link.href"
            class="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full bg-orange-500"
          />
        </a>
      </nav>

      <!-- Auth -->
      <div class="hidden md:flex items-center gap-2">
        <NuxtLink
          to="/auth/login"
          class="rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-neutral-800"
        >
          Connexion
        </NuxtLink>
      </div>

      <!-- Hamburger -->
      <button
        class="md:hidden flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-800 transition"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <i :class="mobileMenuOpen ? 'pi pi-times' : 'pi pi-bars'" />
      </button>
    </div>

    <!-- Mobile -->
    <Transition name="slide-down">
      <div
        v-if="mobileMenuOpen"
        class="md:hidden border-t bg-white px-4 py-4 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <a
          v-for="link in navLinks"
          :key="link.href"
          href="#"
          @click.prevent="scrollToSection(link.href); mobileMenuOpen = false"
          class="block px-4 py-3 rounded-xl"
        >
          {{ link.label }}
        </a>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

/* état */
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)
const activeSection = ref('')

/* navigation */
const navLinks = [
  { label: 'Accueil', href: 'accueil' },
  { label: 'Fonctionnalités', href: 'fonctionnalite' },
  { label: 'Abonnements', href: 'abonnement' },
  { label: 'Contact', href: 'contact' }
]

/* scroll navbar */
const handleScroll = () => {
  isScrolled.value = window.scrollY > 10

  // détecter section active
  navLinks.forEach(link => {
    const el = document.getElementById(link.href)
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (rect.top <= 100 && rect.bottom >= 100) {
      activeSection.value = link.href
    }
  })
}

/* scroll vers section */
const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return

  el.scrollIntoView({
    behavior: 'smooth'
  })
}

/* lifecycle */
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>