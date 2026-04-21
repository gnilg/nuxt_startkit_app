<template>
  <section class="relative overflow-hidden border-y border-gray-100 bg-white
                  py-16 dark:border-neutral-800 dark:bg-neutral-950">

    <!-- ── Titre ──────────────────────────────────────────────────────────── -->
    <div class="text-center mb-12 px-6">
      <p class="text-xs font-bold uppercase tracking-widest
                text-gray-400 dark:text-neutral-600 mb-2">
        Ils nous font confiance
      </p>
      <p class="text-2xl font-extrabold text-gray-900 dark:text-white">
        Restaurants partenaires
      </p>
    </div>

    <!-- ── Marquee ────────────────────────────────────────────────────────── -->
    <div class="relative">
      <div class="fade-left  pointer-events-none absolute left-0  top-0 h-full w-40 z-10" />
      <div class="fade-right pointer-events-none absolute right-0 top-0 h-full w-40 z-10" />

      <!-- Piste 1 → gauche -->
      <div class="marquee-track mb-3">
        <LogoChip
          v-for="(logo, i) in [...restaurantLogos, ...restaurantLogos]"
          :key="`t1-${i}`"
          :logo="logo"
        />
      </div>

      <!-- Piste 2 → droite -->
      <div class="marquee-track marquee-reverse">
        <LogoChip
          v-for="(logo, i) in [...reversed, ...reversed]"
          :key="`t2-${i}`"
          :logo="logo"
        />
      </div>
    </div>

    <!-- ── Compteur ───────────────────────────────────────────────────────── -->
    <div class="mt-10 flex items-center justify-center gap-8 px-6">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="text-center"
      >
        <p class="text-2xl font-extrabold text-gray-900 dark:text-white">
          {{ stat.value }}
        </p>
        <p class="text-xs text-gray-400 dark:text-neutral-600 mt-0.5">
          {{ stat.label }}
        </p>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { computed, defineComponent, h } from 'vue'

// ── Composant logo inline ─────────────────────────────────────────────────────

const LogoChip = defineComponent({
  props: { logo: { type: Object, required: true } },
  setup(props) {
    return () => h(
      'div',
      {
        class: 'flex-shrink-0 flex items-center justify-center mx-6',
      },
      [
        h('div', {
          class: `group flex items-center gap-3 rounded-2xl border border-gray-100
                  bg-gray-50 px-5 py-3 transition-all duration-300
                  hover:border-orange-200 hover:bg-orange-50 hover:shadow-md
                  dark:border-neutral-800 dark:bg-neutral-900
                  dark:hover:border-orange-900 dark:hover:bg-orange-950/20`,
        }, [
          h('img', {
            src: props.logo.logo,
            alt: props.logo.name,
            class: `h-8 object-contain grayscale opacity-50
                    group-hover:grayscale-0 group-hover:opacity-100
                    transition-all duration-300`,
          }),
          h('span', {
            class: `text-xs font-semibold text-gray-400 dark:text-neutral-500
                    group-hover:text-gray-700 dark:group-hover:text-gray-300
                    transition-colors duration-300 whitespace-nowrap`,
          }, props.logo.name),
        ]),
      ]
    )
  },
})

// ── Données ───────────────────────────────────────────────────────────────────

const restaurantLogos = Array.from({ length: 6 }, (_, i) => ({
  name: `Restaurant ${i + 1}`,
  logo: `/images/logos/resto_partenaire_logo/resto${i + 1}.png`,
}))

const reversed = computed(() => [...restaurantLogos].reverse())

const stats = [
  { value: '500+',  label: 'Restaurants actifs'  },
  { value: '50k+',  label: 'Commandes traitées'  },
  { value: '4.9/5', label: 'Note moyenne'         },
]
</script>

<style scoped>
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 30s linear infinite;
}
.marquee-track:hover { animation-play-state: paused; }
.marquee-reverse     { animation-direction: reverse; }

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

.fade-left {
  background: linear-gradient(to right, var(--fade-color, white), transparent);
}
.fade-right {
  background: linear-gradient(to left, var(--fade-color, white), transparent);
}

:global(:root) .fade-left,
:global(:root) .fade-right {
  --fade-color: #ffffff;
}

:global(.dark) .fade-left,
:global(.dark) .fade-right {
  --fade-color: #030712;
}
</style>
