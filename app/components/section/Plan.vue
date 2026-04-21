<template>
  <section id="abonnement" class="relative overflow-hidden bg-gray-50
                                   dark:bg-neutral-950 py-24">

    <!-- Décor fond -->
    <div class="pointer-events-none absolute inset-0">
      <div class="orb orb-1" />
      <div class="orb orb-2" />
    </div>

    <div class="relative z-10 mx-auto max-w-7xl px-6">

      <!-- ── Titre ──────────────────────────────────────────────────────────── -->
      <div class="text-center mb-16">
        <span class="inline-block rounded-full border border-orange-200 bg-orange-50
                     px-4 py-1.5 text-xs font-bold uppercase tracking-widest
                     text-orange-600 mb-4
                     dark:border-orange-900 dark:bg-orange-950/30 dark:text-orange-400">
          Tarifs
        </span>
        <h2 class="text-4xl font-extrabold tracking-tight text-gray-900
                   dark:text-white sm:text-5xl">
          Choisissez votre plan
        </h2>
        <p class="mt-4 text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
          Toutes les fonctionnalités incluses. Choisissez selon la durée
          qui vous convient.
        </p>
      </div>

      <!-- ── Plans ──────────────────────────────────────────────────────────── -->
      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div
          v-for="(plan, i) in plans"
          :key="plan.id"
          class="plan-card group relative flex flex-col rounded-2xl border p-8
                 transition-all duration-300 hover:-translate-y-1
                 bg-white dark:bg-neutral-900"
          :class="plan.highlighted
            ? 'border-orange-300 shadow-xl shadow-orange-100/60 dark:border-orange-800 dark:shadow-orange-900/20'
            : 'border-gray-100 shadow-md dark:border-neutral-800'"
          :style="{ animationDelay: `${i * 120}ms` }"
        >
          <!-- Badge populaire -->
          <div
            v-if="plan.highlighted"
            class="absolute -top-3.5 left-1/2 -translate-x-1/2"
          >
            <span class="inline-flex items-center gap-1.5 rounded-full
                         bg-primary px-4 py-1 text-xs font-bold text-white shadow-md">
              <i class="pi pi-star-fill text-[10px]" />
              Le plus populaire
            </span>
          </div>

          <!-- Nom + durée -->
          <div class="mb-6">
            <h3 class="text-2xl font-extrabold text-gray-900 dark:text-white">
              {{ plan.name }}
            </h3>
            <div class="mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1
                        text-xs font-bold"
              :class="plan.highlighted
                ? 'bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400'
                : 'bg-gray-100 text-gray-600 dark:bg-neutral-800 dark:text-neutral-400'"
            >
              <i class="pi pi-calendar text-[10px]" />
              {{ plan.duration }}
            </div>
          </div>

          <!-- Prix -->
          <div class="mb-8">
            <div class="flex items-baseline gap-1">
              <span class="text-4xl font-extrabold text-gray-900 dark:text-white">
                {{ plan.price === 0 ? 'Gratuit' : formatPrice(plan.price) + ' F CFA' }}
              </span>
            </div>
            <p class="mt-1 text-xs text-gray-400 dark:text-neutral-500">
              {{ plan.price === 0 ? 'Sans carte bancaire' : 'Paiement unique · ' + plan.duration }}
            </p>
          </div>

          <!-- Features -->
          <ul class="flex-1 space-y-3 mb-8">
            <li
              v-for="feature in features"
              :key="feature"
              class="flex items-center gap-3 text-sm
                     text-gray-700 dark:text-gray-300"
            >
              <div class="flex h-5 w-5 flex-shrink-0 items-center justify-center
                          rounded-full bg-green-100 dark:bg-green-950">
                <i class="pi pi-check text-[9px] text-green-600 dark:text-green-400" />
              </div>
              {{ feature }}
            </li>
          </ul>

          <!-- CTA -->
          <a
            class="flex w-full items-center justify-center gap-2 rounded-xl
                   py-3 text-sm font-semibold transition-all duration-200
                   hover:scale-[1.02] active:scale-100"
            :class="plan.highlighted
              ? 'bg-primary text-white shadow-md shadow-orange-200/60 hover:bg-orange-600 dark:shadow-orange-900/30'
              : 'bg-gray-900 text-white hover:bg-gray-700 dark:bg-neutral-700 dark:hover:bg-neutral-600'"
          >
            Commencer {{ plan.duration }}
            <i class="pi pi-arrow-right text-xs" />
          </a>
        </div>
      </div>

      <!-- ── Note bas de page ───────────────────────────────────────────────── -->
      <div class="mt-12 rounded-2xl border border-gray-100 bg-white p-6
                  dark:border-neutral-800 dark:bg-neutral-900">
        <div class="flex items-start gap-4">
          <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center
                      rounded-full bg-orange-100 dark:bg-orange-950">
            <i class="pi pi-info-circle text-sm text-orange-600 dark:text-orange-400" />
          </div>
          <div class="space-y-1 text-sm text-gray-500 dark:text-gray-400">
            <p>
              <span class="font-semibold text-gray-700 dark:text-gray-300">Free</span>
              — Accès complet pendant 14 jours, sans carte bancaire.
            </p>
            <p>
              <span class="font-semibold text-gray-700 dark:text-gray-300">Essential</span>
              — Accès complet pendant 1 mois, renouvelable.
            </p>
            <p>
              <span class="font-semibold text-gray-700 dark:text-gray-300">Elite</span>
              — Accès complet pendant 3 mois au meilleur tarif.
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
// ── Features identiques pour tous les plans ───────────────────────────────────

const features = [
  'QR Code Menu',
  'Gestion des employés',
  'Multi-point de vente',
  'Personnalisation du thème',
  'Impression de reçus',
  'Rédaction de rapports',
  'Notifications en temps réel',
]

// ── Plans ─────────────────────────────────────────────────────────────────────

const plans = [
  { id: 'free',      name: 'Free',      price: 0,      duration: '14 jours', highlighted: false },
  { id: 'essential', name: 'Essential', price: 15_000, duration: '1 mois',   highlighted: true  },
  { id: 'elite',     name: 'Elite',     price: 40_000, duration: '3 mois',   highlighted: false },
]

// ── Helpers ───────────────────────────────────────────────────────────────────

const formatPrice = (n: number) =>
  new Intl.NumberFormat('fr-FR').format(n)
</script>

<style scoped>
/* ── Orbes ─────────────────────────────────────────────────────────────────── */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.08;
}
.orb-1 { width: 450px; height: 450px; background: #f97316; top: -100px;   right: -100px; }
.orb-2 { width: 350px; height: 350px; background: #4f46e5; bottom: -80px; left: -60px;   }

/* ── Cards ─────────────────────────────────────────────────────────────────── */
.plan-card {
  opacity: 0;
  transform: translateY(28px);
  animation: fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

:global(.dark) .plan-card:hover {
  box-shadow: 0 20px 48px rgba(0,0,0,0.3);
}

@keyframes fade-up {
  to { opacity: 1; transform: translateY(0); }
}
</style>
