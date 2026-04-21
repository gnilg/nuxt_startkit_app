<template>
  
  <div class="flex h-screen overflow-hidden bg-gray-50 dark:bg-neutral-950">

    <!-- ── Sidebar Desktop ────────────────────────────────────────────────── -->
    <DashboardSideBar
      :dark-mode="darkMode"
      @toggle-dark="toggleDark"
      class="hidden md:flex flex-shrink-0"
    />

    <!-- ── Sidebar Mobile ─────────────────────────────────────────────────── -->
    <Transition
      enter-active-class="transform transition duration-300 ease-out"
      enter-from-class="-translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transform transition duration-300 ease-in"
      leave-from-class="translate-x-0"
      leave-to-class="-translate-x-full"
    >
      <DashboardSideBar
        v-if="sidebarOpen"
        :dark-mode="darkMode"
        @toggle-dark="toggleDark"
        class="fixed inset-y-0 left-0 z-50 md:hidden flex-shrink-0"
      />
    </Transition>

    <!-- Overlay mobile -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
        @click="sidebarOpen = false"
      />
    </Transition>

    <!-- ── Contenu principal ──────────────────────────────────────────────── -->
    <div class="flex flex-1 flex-col overflow-hidden">

      <!-- Header Mobile -->
      <header
        class="md:hidden flex items-center justify-between px-4 py-3
               border-b border-gray-100 bg-white dark:bg-neutral-900
               dark:border-neutral-800 flex-shrink-0"
      >
        <button
          @click="sidebarOpen = true"
          class="flex h-9 w-9 items-center justify-center rounded-xl
                 hover:bg-gray-100 dark:hover:bg-neutral-800 transition"
          aria-label="Ouvrir le menu"
        >
          <i class="pi pi-bars text-base" />
        </button>

        <!-- Logo centré -->
        <div class="flex items-center gap-2">
          <div class="flex h-7 w-7 items-center justify-center rounded-lg
                      bg-orange-500 text-white font-black text-sm">
            R
          </div>
          <span class="font-bold text-sm text-gray-900 dark:text-white">Restoza</span>
        </div>

        <!-- Avatar + badge commandes -->
        <div class="relative">
          <div class="flex h-9 w-9 items-center justify-center rounded-full
                      bg-orange-100 dark:bg-orange-950 text-orange-600
                      dark:text-orange-400 font-bold text-sm">
            {{ userInitial }}
          </div>
          <span
            v-if="pendingOrdersCount > 0"
            class="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center
                   rounded-full bg-red-500 text-white text-[9px] font-bold"
          >
            {{ pendingOrdersCount > 9 ? '9+' : pendingOrdersCount }}
          </span>
        </div>
      </header>

      <!-- Header Desktop -->
      <header
        class="hidden md:flex items-center justify-between px-6 py-3
               border-b border-gray-100 bg-white dark:bg-neutral-900
               dark:border-neutral-800 flex-shrink-0"
      >
        <!-- Fil d'ariane / rôle -->
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold uppercase tracking-widest
                       text-gray-400 dark:text-neutral-600">
            {{ roleLabel }}
          </span>
          <i class="pi pi-chevron-right text-[10px] text-gray-300 dark:text-neutral-700" />
          <span class="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {{ currentPageTitle }}
          </span>
        </div>

        <!-- Droite : commandes + utilisateur -->
        <div class="flex items-center gap-3">

          <!-- Badge commandes (seulement pour owners/staff) -->
          <button
            v-if="canViewOrders && pendingOrdersCount > 0"
            @click="navigateTo('/owner/orders')"
            class="relative flex items-center gap-2 rounded-xl border border-orange-200
                   bg-orange-50 px-3 py-1.5 text-sm font-semibold text-orange-600
                   hover:bg-orange-100 transition dark:border-orange-900
                   dark:bg-orange-950/40 dark:text-orange-400"
          >
            <i class="pi pi-cart-plus text-sm" />
            {{ pendingOrdersCount }} commande{{ pendingOrdersCount > 1 ? 's' : '' }}
            <span class="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center
                         justify-center rounded-full bg-red-500">
              <span class="h-2 w-2 rounded-full bg-red-500 animate-ping opacity-75" />
            </span>
          </button>

          <!-- Séparateur -->
          <div class="h-6 w-px bg-gray-200 dark:bg-neutral-700" />

          <!-- Profil utilisateur -->
          <div class="flex items-center gap-2.5">
            <div class="flex h-8 w-8 items-center justify-center rounded-full
                        bg-orange-100 dark:bg-orange-950 text-orange-600
                        dark:text-orange-400 font-bold text-sm flex-shrink-0">
              {{ userInitial }}
            </div>
            <div class="hidden lg:block">
              <p class="text-sm font-semibold text-gray-900 dark:text-white leading-none">
                {{ userName }}
              </p>
              <p class="text-xs text-gray-400 mt-0.5">{{ roleLabel }}</p>
            </div>
          </div>
        </div>
      </header>

      <!-- ── Contenu de la page ─────────────────────────────────────────── -->
      <main class="flex-1 overflow-auto">
        <div class="p-4 sm:p-6 lg:p-8 max-w-full">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue'

// ── Auth Store ────────────────────────────────────────────────────────────────
const { user, hasRole, hasAnyRole, can } = useAuthUser()

const toast = useToast()


// ── Computed ──────────────────────────────────────────────────────────────────
const userName = computed(() => user.value?.name ?? 'Utilisateur')
const userInitial = computed(() => userName.value.charAt(0).toUpperCase())

const pendingOrdersCount = computed(() => user.value?.pendingOrders ?? 0)
const notPaidOrdersCount = computed(() => user.value?.notPaidOrders ?? 0)

// ── Rôle Label ────────────────────────────────────────────────────────────────
const roleLabel = computed(() => {
  if (hasAnyRole(['super-admin', 'super_admin'])) return 'Super Admin'
  if (hasRole('admin')) return 'Admin'
  if (hasRole('owner')) return 'Propriétaire'
  if (hasRole('caissier')) return 'Caissier'
  if (hasRole('cuisinier')) return 'Cuisinier'
  return 'Utilisateur'
})

// ── Permissions ───────────────────────────────────────────────────────────────
const canViewOrders = computed(() => can('view orders'))

// ── Titre de page courant ─────────────────────────────────────────────────────
const route = useRoute()
const currentPageTitle = computed(() => {
  // Extraire le titre depuis le nom de la route
  const routeName = route.name?.toString() ?? ''
  
  const titles: Record<string, string> = {
    'owner-dashboard': 'Dashboard',
    'owner-tables': 'Tables',
    'owner-qr': 'QR Codes',
    'owner-dishes': 'Plats',
    'owner-menus': 'Menus',
    'owner-orders': 'Commandes',
    'owner-sales': 'Ventes',
    'owner-payments': 'Paiements',
    'owner-employes': 'Employés',
    'owner-settings': 'Paramètres',
    'admin-dashboard': 'Dashboard',
    'admin-restaurants': 'Restaurants',
    'admin-plans': 'Abonnements',
  }
  
  return titles[routeName] ?? 'Dashboard'
})

// ── Dark mode ─────────────────────────────────────────────────────────────────
const darkMode = ref(false)

onMounted(() => { 

  darkMode.value =
    localStorage.getItem('darkMode') === 'true' ||
    window.matchMedia('(prefers-color-scheme: dark)').matches
})

watch(darkMode, val => {
  if (typeof window !== 'undefined') {
    document.documentElement.classList.toggle('dark', val)
    localStorage.setItem('darkMode', String(val))
  }
}, { immediate: true })

const toggleDark = () => {
  darkMode.value = !darkMode.value
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
const sidebarOpen = ref(false)

// ── Echo — écoute des commandes en temps réel ────────────────────────────────
// onMounted(() => {
//   const restaurantId = user.value?.restaurant?.id
//   if (restaurantId && canViewOrders.value) {
//     // Écouter les nouvelles commandes via Laravel Echo
//     window.Echo?.channel(`restaurant.${restaurantId}`)
//       .listen('OrderCreated', (e: any) => {
//         toast.success(`Nouvelle commande #${e.order.id}`)
//         // Rafraîchir le compteur
//         authStore.fetchMe()
//       })
//   }
// })
</script>