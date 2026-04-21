<template>
  <section id="fonctionnalite" class="relative overflow-hidden bg-gray-50
                                       dark:bg-neutral-950 py-24">

    <!-- Décor fond -->
    <div class="pointer-events-none absolute inset-0">
      <div class="orb orb-1" />
      <div class="orb orb-2" />
    </div>

    <div class="relative z-10 mx-auto max-w-7xl px-6">

      <!-- ── Titre ──────────────────────────────────────────────────────────── -->
      <div class="text-center mb-16">
        <span class="inline-block rounded-full border border-primary-200 bg-primary-50
                     px-4 py-1.5 text-xs font-bold uppercase tracking-widest
                     text-primary-600 mb-4
                     dark:border-primary-900 dark:bg-primary-950/30 dark:text-primary-400">
          Fonctionnalités
        </span>
        <h2 class="text-4xl font-extrabold tracking-tight text-gray-900
                   dark:text-white sm:text-5xl">
          Tout ce dont vous avez besoin
        </h2>
        <p class="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Une suite complète d'outils pensés pour les restaurateurs modernes.
        </p>
      </div>

      <!-- ── Grille ──────────────────────────────────────────────────────────── -->
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(feature, i) in features"
          :key="feature.title"
          class="feature-card group
                 border border-gray-100 bg-white
                 dark:border-neutral-800 dark:bg-neutral-900"
          :style="{ animationDelay: `${i * 80}ms` }"
        >
          <!-- Halo coloré -->
          <div
            class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                   transition-opacity duration-500 pointer-events-none"
            :style="{ background: `radial-gradient(circle at 50% 0%, ${feature.color}18, transparent 65%)` }"
          />

          <!-- Icône -->
          <div
            class="relative z-10 flex h-12 w-12 items-center justify-center
                   rounded-2xl transition-transform duration-300 group-hover:scale-110"
            :style="{ background: `${feature.color}18` }"
          >
            <i :class="feature.icon" class="text-xl" :style="{ color: feature.color }" />
          </div>

          <!-- Badge -->
          <span
            class="relative z-10 self-start rounded-full px-3 py-1
                   text-xs font-semibold"
            :style="{
              background: `${feature.color}18`,
              color: feature.color,
            }"
          >
            {{ feature.badge }}
          </span>

          <!-- Texte -->
          <div class="relative z-10">
            <h3 class="text-base font-bold mb-1
                       text-gray-900 dark:text-white">
              {{ feature.title }}
            </h3>
            <p class="text-sm leading-relaxed
                      text-gray-500 dark:text-neutral-400">
              {{ feature.description }}
            </p>
          </div>

          <!-- Trait coloré en bas -->
          <div
            class="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0
                   group-hover:w-3/4 rounded-full transition-all duration-500"
            :style="{ background: feature.color }"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const features = [
  {
    badge:       'Commande QR',
    title:       'Menu digital',
    description: 'Les clients consultent le menu et passent commande sans serveur.',
    icon:        'pi pi-qrcode',
    color:       '#f97316',
  },
  {
    badge:       'Temps réel',
    title:       'Notifications',
    description: 'Réception instantanée des commandes sur tous les appareils.',
    icon:        'pi pi-bell',
    color:       '#3b82f6',
  },
  {
    badge:       'Tracking',
    title:       'Suivi des commandes',
    description: 'Visualisez l\'état des commandes de la préparation à la livraison.',
    icon:        'pi pi-list-check',
    color:       '#22c55e',
  },
  {
    badge:       'Organisation',
    title:       'Gestion des employés',
    description: 'Créez des rôles et contrôlez les accès de votre personnel.',
    icon:        'pi pi-users',
    color:       '#a855f7',
  },
  {
    badge:       'Scalabilité',
    title:       'Multi-point de vente',
    description: 'Gérez plusieurs restaurants depuis un seul compte.',
    icon:        'pi pi-map',
    color:       '#06b6d4',
  },
  {
    badge:       'Branding',
    title:       'Personnalisation',
    description: 'Adaptez les couleurs et l\'identité visuelle à votre marque.',
    icon:        'pi pi-palette',
    color:       '#ec4899',
  },
  {
    badge:       'Facturation',
    title:       'Impression de reçus',
    description: 'Générez et imprimez automatiquement les reçus clients.',
    icon:        'pi pi-print',
    color:       '#eab308',
  },
  {
    badge:       'Statistiques',
    title:       'Rapports & analyses',
    description: 'Suivez vos ventes, performances et revenus en temps réel.',
    icon:        'pi pi-chart-bar',
    color:       '#ef4444',
  },
]
</script>

<style scoped>
/* ── Orbes ─────────────────────────────────────────────────────────────────── */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.08;
}
.orb-1 { width: 400px; height: 400px; background: #f97316; top: -80px;    left: -80px;  }
.orb-2 { width: 350px; height: 350px; background: #a855f7; bottom: -60px; right: -60px; }

/* ── Cards ─────────────────────────────────────────────────────────────────── */
/* ✅ Couleurs retirées du CSS — gérées par Tailwind dark: dans le template */
.feature-card {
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

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.08);
}

/* ✅ Dark mode — ombre plus subtile */
:global(.dark) .feature-card:hover {
  box-shadow: 0 16px 40px rgba(0,0,0,0.3);
}

@keyframes fade-up {
  to { opacity: 1; transform: translateY(0); }
}
</style>
