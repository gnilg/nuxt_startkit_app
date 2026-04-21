
<template>
    <section id="accueil" class="relative overflow-hidden pt-20">

        <!-- Fond décoratif -->
        <div class="pointer-events-none absolute inset-0 overflow-hidden">
          <div class="orb orb-orange" />
          <div class="orb orb-amber" />
          <!-- Grille -->
          <svg class="absolute inset-0 h-full w-full opacity-[0.03]">
            <defs>
              <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0L0 0 0 40" fill="none" stroke="currentColor" stroke-width="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div class="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col
                    items-center gap-12 px-4 py-16 sm:px-6
                    md:flex-row md:py-24">

          <!-- Texte -->
          <div class="flex-1 space-y-8 hero-text">

            <!-- Badge -->
            <div class="inline-flex items-center gap-2 rounded-full border border-orange-200
                        bg-orange-50 px-4 py-1.5 text-xs font-semibold text-orange-700
                        dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-400">
              <span class="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Nouveau · Version 1.0.1 disponible
            </div>

            <!-- Titre avec mot cyclique -->
            <h1 class="text-4xl font-extrabold leading-tight tracking-tight
                       sm:text-5xl lg:text-6xl">
              Gérez votre restaurant
              <br>
              <span class="text-primary word-wrap">
                <span
                  v-for="(word, i) in cycleWords"
                  :key="i"
                  class="cycle-word absolute"
                  :class="{ active: i === currentWordIndex }"
                >{{ word }}</span>
                <!-- Espace réservé pour la hauteur -->
                <span class="invisible">{{ cycleWords[0] }}</span>
              </span>
            </h1>

            <p class="max-w-lg text-base text-gray-500 leading-relaxed dark:text-gray-400">
              Commandes, ventes et performances réunies dans une plateforme
              simple, rapide et moderne — conçue pour les restaurateurs exigeants.
            </p>

            <!-- CTA -->
            <div class="flex flex-col gap-3 sm:flex-row">
              <NuxtLink
                to="/login"
                class="btn-primary inline-flex items-center justify-center gap-2
                       rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold
                       text-white shadow-lg shadow-orange-200/60
                       hover:bg-orange-600 hover:scale-105 active:scale-100
                       transition-all duration-200 dark:shadow-orange-900/30"
              >
                <i class="pi pi-bolt text-xs" />
                Démarrer gratuitement
              </NuxtLink>
              <NuxtLink
                to="/register"
                class="inline-flex items-center justify-center gap-2 rounded-xl
                       border border-gray-200 px-7 py-3.5 text-sm font-semibold
                       hover:bg-gray-50 hover:scale-105 active:scale-100
                       transition-all duration-200
                       dark:border-neutral-700 dark:hover:bg-neutral-800"
              >
                Voir la démo
                <i class="pi pi-play text-xs" />
              </NuxtLink>
            </div>

            <!-- Stats -->
            <div class="flex flex-wrap gap-8 pt-2 justify-center md:justify-start">
              <div v-for="s in stats" :key="s.label" class="text-center md:text-left">
                <p class="text-2xl font-extrabold text-gray-900 dark:text-white">
                  {{ s.value }}
                </p>
                <p class="text-xs text-gray-400 mt-0.5">{{ s.label }}</p>
              </div>
            </div>
          </div>

          <!-- Vidéo -->
          <div class="flex flex-1 justify-center hero-visual">
            <div class="relative w-full max-w-xl group">
              <!-- Halo orange -->
              <div class="absolute -inset-3 rounded-3xl bg-primary/10
                          blur-2xl transition-all duration-500
                          group-hover:bg-primary/20" />
              <!-- Cartes flottantes -->
              <div class="float-card-1 absolute -top-4 -left-6 z-10
                          flex items-center gap-3 rounded-2xl bg-white px-4 py-3
                          shadow-xl border border-gray-100 dark:bg-neutral-800
                          dark:border-neutral-700">
                <div class="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <i class="pi pi-arrow-up text-green-600 text-xs" />
                </div>
                <div>
                  <p class="text-xs font-bold text-gray-900 dark:text-white">+24% ce mois</p>
                  <p class="text-xs text-gray-400">Chiffre d'affaires</p>
                </div>
              </div>
              <div class="float-card-2 absolute -bottom-4 -right-4 z-10
                          flex items-center gap-3 rounded-2xl bg-white px-4 py-3
                          shadow-xl border border-gray-100 dark:bg-neutral-800
                          dark:border-neutral-700">
                <div class="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
                  <i class="pi pi-shopping-cart text-orange-600 text-xs" />
                </div>
                <div>
                  <p class="text-xs font-bold text-gray-900 dark:text-white">142 commandes</p>
                  <p class="text-xs text-gray-400">Aujourd'hui</p>
                </div>
              </div>
              <video
                class="relative w-full rounded-2xl shadow-2xl ring-1
                       ring-gray-900/10 dark:ring-white/10"
                src="assets/videos/restoza_demo.mp4"
                muted autoplay loop playsinline
              />
            </div>
          </div>
        </div>
      </section>

</template>
<script setup>


const cycleWords    = ['plus vite.', 'sans stress.', 'plus smart.', 'avec style.']
const currentWordIndex = ref(0)
let wordInterval

const showScrollTop = ref(false)
const handleScroll  = () => { showScrollTop.value = window.scrollY > 400; isScrolled.value = window.scrollY > 60 }
const scrollToTop   = () => window.scrollTo({ top: 0, behavior: 'smooth' })


const stats = [
  { value: '500+', label: 'Restaurants'   },
  { value: '99%',  label: 'Disponibilité' },
  { value: '24/7', label: 'Support'       },
]

onMounted(() => {
  wordInterval = setInterval(() => {
    currentWordIndex.value = (currentWordIndex.value + 1) % cycleWords.length
  }, 2500)
})

onUnmounted(() => clearInterval(wordInterval))





</script>
<style scoped>
/* ── Orbes fond ────────────────────────────────────────────────────────────── */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
}
.orb-orange { width: 600px; height: 600px; background: #f97316; top: -200px; right: -100px; animation: drift 14s ease-in-out infinite; }
.orb-amber  { width: 400px; height: 400px; background: #fbbf24; bottom: -100px; left: -80px;  animation: drift 10s ease-in-out infinite reverse; }

@keyframes drift {
  0%,100% { transform: translate(0,0)    scale(1);    }
  33%      { transform: translate(30px,-40px) scale(1.08); }
  66%      { transform: translate(-20px,20px) scale(0.94); }
}

/* ── Hero entrée ───────────────────────────────────────────────────────────── */
.hero-text   { animation: fade-up .7s ease both .1s; }
.hero-visual { animation: fade-up .7s ease both .35s; }

@keyframes fade-up {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0);    }
}

/* ── Mot cyclique ──────────────────────────────────────────────────────────── */
.word-wrap { position: relative; display: inline-block; }

.cycle-word {
  opacity: 0;
  transform: translateY(12px);
  transition: opacity .4s ease, transform .4s ease;
  white-space: nowrap;
}
.cycle-word.active {
  opacity: 1;
  transform: translateY(0);
}

/* ── Cartes flottantes ─────────────────────────────────────────────────────── */
.float-card-1 { animation: float-y 4s ease-in-out infinite; }
.float-card-2 { animation: float-y 5s ease-in-out infinite 1s; }

@keyframes float-y {
  0%,100% { transform: translateY(0);    }
  50%     { transform: translateY(-8px); }
}

/* ── Dashboard 3D ──────────────────────────────────────────────────────────── */
.dashboard-3d { cursor: default; }


/* ── Menu mobile ───────────────────────────────────────────────────────────── */
.slide-down-enter-active,
.slide-down-leave-active { transition: all .25s ease; }
.slide-down-enter-from,
.slide-down-leave-to     { opacity: 0; transform: translateY(-8px); }

/* ── Scroll to top ─────────────────────────────────────────────────────────── */
.fade-scale-enter-active,
.fade-scale-leave-active { transition: all .25s ease; }
.fade-scale-enter-from,
.fade-scale-leave-to     { opacity: 0; transform: scale(0.8); }
</style>
