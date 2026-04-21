<template>
  <section id="nouveaute" class="relative overflow-hidden bg-white dark:bg-neutral-950 py-24">

    <!-- Décor fond -->
    <div class="pointer-events-none absolute inset-0">
      <div class="orb orb-1" />
      <div class="orb orb-2" />
      <!-- Grille de points -->
      <svg class="absolute inset-0 h-full w-full opacity-[0.03] dark:opacity-[0.04]">
        <defs>
          <pattern id="dots-new" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots-new)" />
      </svg>
    </div>

    <div class="relative z-10 mx-auto max-w-7xl px-6">

      <!-- ── Titre ──────────────────────────────────────────────────────────── -->
      <div class="text-center mb-16">
        <span class="inline-block rounded-full border border-blue-200 bg-blue-50
                     px-4 py-1.5 text-xs font-bold uppercase tracking-widest
                     text-blue-600 mb-4
                     dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-400">
          Roadmap
        </span>
        <h2 class="text-4xl font-extrabold tracking-tight text-gray-900
                   dark:text-white sm:text-5xl">
          Nouveautés à venir
        </h2>
        <p class="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Nous travaillons en continu pour améliorer votre expérience.
        </p>
      </div>

      <!-- ── Grille ──────────────────────────────────────────────────────────── -->
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(item, i) in roadmap"
          :key="item.title"
          class="future-card group
                 border border-gray-100 bg-white
                 dark:border-neutral-800 dark:bg-neutral-900"
          :style="{ animationDelay: `${i * 80}ms` }"
        >
          <!-- Halo -->
          <div
            class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                   transition-opacity duration-500 pointer-events-none"
            :style="{ background: `radial-gradient(circle at 50% 0%, ${item.color}18, transparent 65%)` }"
          />

          <!-- Icône + statut -->
          <div class="relative z-10 flex items-start justify-between w-full">
            <div
              class="flex h-12 w-12 items-center justify-center rounded-2xl
                     transition-transform duration-300 group-hover:scale-110"
              :style="{ background: `${item.color}18` }"
            >
              <i :class="item.icon" class="text-xl" :style="{ color: item.color }" />
            </div>

            <!-- Badge statut -->
            <span
              class="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
              :class="item.status === 'soon'
                ? 'bg-orange-100 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400'
                : 'bg-gray-100 text-gray-500 dark:bg-neutral-800 dark:text-neutral-400'"
            >
              {{ item.status === 'soon' ? 'Bientôt' : 'Planifié' }}
            </span>
          </div>

          <!-- Badge catégorie -->
          <span
            class="relative z-10 self-start rounded-full px-3 py-1
                   text-xs font-semibold"
            :style="{
              background: `${item.color}12`,
              color: item.color,
            }"
          >
            {{ item.badge }}
          </span>

          <!-- Texte -->
          <div class="relative z-10 flex-1">
            <h3 class="text-base font-bold mb-1.5
                       text-gray-900 dark:text-white">
              {{ item.title }}
            </h3>
            <p class="text-sm leading-relaxed
                      text-gray-500 dark:text-neutral-400">
              {{ item.description }}
            </p>
          </div>

          <!-- Trait coloré en bas -->
          <div
            class="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0
                   group-hover:w-3/4 rounded-full transition-all duration-500"
            :style="{ background: item.color }"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const roadmap = [
  {
    badge:       'Tracking avancé',
    title:       'Suivi intelligent des commandes',
    description: 'Visualisez en temps réel chaque étape : préparation, prêt, livré.',
    icon:        'pi pi-list-check',
    color:       '#f97316',
    status:      'soon',
  },
  {
    badge:       'Paiements',
    title:       'Paiement en ligne intégré',
    description: 'Mobile Money, cartes bancaires et paiements sans contact.',
    icon:        'pi pi-credit-card',
    color:       '#22c55e',
    status:      'soon',
  },
  {
    badge:       'Clients',
    title:       'Programme de fidélité',
    description: 'Points, récompenses et offres personnalisées pour vos clients.',
    icon:        'pi pi-star',
    color:       '#eab308',
    status:      'planned',
  },
  {
    badge:       'Logistique',
    title:       'Gestion des livraisons',
    description: 'Attribution automatique des livreurs et suivi des livraisons.',
    icon:        'pi pi-truck',
    color:       '#3b82f6',
    status:      'planned',
  },
  {
    badge:       'IA & Analytics',
    title:       'Prévisions & recommandations',
    description: 'Analyse des ventes et suggestions intelligentes basées sur les données.',
    icon:        'pi pi-sparkles',
    color:       '#a855f7',
    status:      'planned',
  },
  {
    badge:       'Mobile',
    title:       'Application mobile dédiée',
    description: 'Gérez votre restaurant partout, depuis Android et iOS.',
    icon:        'pi pi-mobile',
    color:       '#06b6d4',
    status:      'soon',
  },
]
</script>

<style scoped>
/* ── Orbes ─────────────────────────────────────────────────────────────────── */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.06;
}
.orb-1 { width: 400px; height: 400px; background: #3b82f6; top: -80px;    right: -80px; }
.orb-2 { width: 350px; height: 350px; background: #a855f7; bottom: -60px; left: -60px;  }

/* ── Cards ─────────────────────────────────────────────────────────────────── */
.future-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  opacity: 0;
  transform: translateY(24px);
  animation: fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.future-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.08);
}

:global(.dark) .future-card:hover {
  box-shadow: 0 16px 40px rgba(0,0,0,0.3);
}

@keyframes fade-up {
  to { opacity: 1; transform: translateY(0); }
}
</style>
