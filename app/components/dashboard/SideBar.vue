<template>
  <aside class="relative flex h-full w-72 flex-col border-r border-gray-100
           bg-white transition-all duration-300
           dark:border-neutral-800 dark:bg-neutral-900">

    <!-- En-tête -->
    <div class="flex items-center justify-between px-5 py-4 border-b
                border-gray-100 dark:border-neutral-800">
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <div class="flex h-9 w-9 flex-shrink-0 items-center justify-center
                    rounded-xl bg-primary text-white font-black text-lg
                    shadow-md shadow-orange-200/50 group-hover:scale-105
                    transition-transform duration-200 dark:shadow-orange-900/30">
          R
        </div>
        <span class="text-base font-bold tracking-tight text-gray-900
                     dark:text-white">
          Restoza
        </span>
      </NuxtLink>

      <NuxtLink to="/owner/subscription/create">
        <div
          class="flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5
                 text-xs font-semibold transition-all duration-200
                 hover:scale-105 active:scale-100"
          :class="daysLeft <= 5
            ? 'border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400'
            : 'border-orange-200 bg-orange-50 text-orange-600 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-400'"
        >
          <i class="pi pi-crown text-[10px]" />
          {{ planName }}
          <span class="font-normal opacity-70">· {{ daysLeft }}j</span>
        </div>
      </NuxtLink>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
      <p class="px-3 mb-3 text-[10px] font-bold uppercase tracking-widest
                text-gray-400 dark:text-neutral-600">
        {{ sectionLabel }}
      </p>

      <!-- Admin / Super Admin -->
      <template v-if="hasAnyRole(['admin', 'super-admin'])">
        <DashboardSidebarItem 
          icon="pi-th-large" 
          label="Dashboard" 
          link="/admin/dashboard" 
        />
        <DashboardSidebarItem 
          icon="pi-home" 
          label="Restaurants" 
          link="/users/restaurants" 
        />
        <DashboardSidebarItem 
          icon="pi-crown" 
          label="Abonnements" 
          link="/admin/plans" 
        />
      </template>

      <!-- Owner -->
      <template v-if="hasRole('owner')">
        <DashboardSidebarItem 
          icon="pi-th-large" 
          label="Dashboard" 
          link="/owner/dashboard" 
        />
        <DashboardSidebarItem 
          v-if="can('manage tables')"
          label="Tables" 
          icon="pi-table" 
          link="/owner/tables" 
        />
        <DashboardSidebarItem 
          v-if="can('manage qr codes')"
          icon="pi-qrcode" 
          label="QR Codes" 
          link="/owner/qr" 
        />
        <DashboardSidebarItem 
          v-if="can('manage dishes')"
          icon="pi-chart-pie" 
          label="Plats" 
          link="/owner/dishes" 
        />
        <DashboardSidebarItem 
          v-if="can('manage menus')"
          icon="pi-palette" 
          label="Menus" 
          link="/owner/menus" 
        />

        <div class="my-3 border-t border-gray-100 dark:border-neutral-800" />
        <p class="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest
                  text-gray-400 dark:text-neutral-600">
          Opérations
        </p>

        <DashboardSidebarItem
          v-if="can('view orders')"
          icon="pi-cart-plus"
          label="Commandes"
          link="/owner/orders"
          :badge="unread > 0 ? unread : null"
        />
        <DashboardSidebarItem 
          v-if="can('view sales')"
          icon="pi-chart-bar" 
          label="Ventes" 
          link="/owner/sales" 
        />
        <DashboardSidebarItem 
          v-if="can('manage payments')"
          icon="pi-wallet" 
          :badge="notPaidOrders > 0 ? notPaidOrders : null"   
          label="Paiements"  
          link="/owner/payments" 
        />
        <DashboardSidebarItem 
          v-if="can('manage employees')"
          icon="pi-users" 
          label="Employés" 
          link="/owner/employes" 
        />

        <div class="my-3 border-t border-gray-100 dark:border-neutral-800" />
        <p class="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest
                  text-gray-400 dark:text-neutral-600">
          Analyses
        </p>

        <DashboardSidebarItem 
          v-if="can('manage settings')"
          icon="pi-cog" 
          label="Paramètres" 
          link="/owner/settings" 
        />
      </template>
    </nav>

    <!-- Footer -->
    <div class="border-t border-gray-100 dark:border-neutral-800 p-3 space-y-1">
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1
                  bg-gray-50 dark:bg-neutral-800">
        <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center
                    rounded-full bg-orange-100 dark:bg-orange-950">
          <span class="text-sm font-bold text-orange-600 dark:text-orange-400">
            {{ userInitial }}
          </span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-gray-900 dark:text-white truncate">
            {{ userName }}
          </p>
          <p class="text-xs text-gray-400 truncate capitalize">
            {{ userRole }}
          </p>
        </div>
      </div>

      <button
        @click="logout"
        class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm
               font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30
               transition-all duration-200 group"
      >
        <i class="pi pi-sign-out text-base w-5 flex-shrink-0
                  group-hover:-translate-x-0.5 transition-transform duration-200" />
        Déconnexion
      </button>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'

defineProps({ darkMode: Boolean })
defineEmits(['toggle-dark'])

const { user, hasRole, hasAnyRole, can } = useAuthUser()
const auth = useAuth()

const userName = computed(() => user.value?.name ?? 'Utilisateur')
const userRole = computed(() => user.value?.roles?.[0]?.name ?? 'user')
const userInitial = computed(() => userName.value.charAt(0).toUpperCase())

const sectionLabel = computed(() => {
  if (hasAnyRole(['admin', 'super-admin'])) return 'Administration'
  if (hasRole('owner')) return 'Mon restaurant'
  return 'Menu'
})

const planName = computed(() => user.value?.subscription?.plan_name ?? 'Free')
const daysLeft = computed(() => {
  const endsAt = user.value?.subscription?.ends_at
  if (!endsAt) return 30
  return Math.max(0, Math.ceil((new Date(endsAt) - new Date()) / 86_400_000))
})

const unread = computed(() => user.value?.pendingOrders ?? 0)
const notPaidOrders = computed(() => user.value?.notPaidOrders ?? 0)

const logout = async () => {
  await auth.logout()
}
</script>