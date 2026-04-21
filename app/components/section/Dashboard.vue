<template>
     <section class="bg-gray-50 py-28 dark:bg-neutral-900">
        <div class="mx-auto max-w-7xl px-4 sm:px-6">
          <div class="text-center mb-16">
            <span class="inline-block rounded-full border border-orange-200 bg-orange-50
                         px-4 py-1.5 text-xs font-bold uppercase tracking-widest
                         text-orange-600 mb-4 dark:border-orange-900 dark:bg-orange-950/30">
              Interface
            </span>
            <h2 class="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Un dashboard
              <span class="text-primary">moderne</span>
            </h2>
            <p class="mt-4 text-gray-500 max-w-lg mx-auto dark:text-gray-400">
              Visualisez vos performances en temps réel depuis un tableau de bord
              pensé pour la rapidité.
            </p>
          </div>

          <!-- Carte 3D -->
          <div
            class="dashboard-3d opacity-0 translate-y-8 transition-all duration-700"
            v-intersect
            @mousemove="onMouseMove"
            @mouseleave="onMouseLeave"
            :style="cardStyle"
          >
            <div class="relative overflow-hidden rounded-2xl border shadow-2xl
                        border-gray-200 dark:border-neutral-700
                        bg-white dark:bg-neutral-800">
              <!-- Reflet lumineux -->
              <div
                class="shine-overlay pointer-events-none absolute inset-0 z-10
                       rounded-2xl opacity-0 transition-opacity duration-300"
                :style="shineStyle"
              />
              <img
                src="assets/images/dashboard.png"
                alt="Dashboard Restoza"
                class="w-full object-cover"
                loading="lazy"
              />
              <div
                class="pointer-events-none absolute bottom-0 left-0 h-48 w-full
                       bg-gradient-to-t from-white via-white/40 to-transparent
                       dark:from-neutral-900 dark:via-neutral-900/40"
              />
            </div>
          </div>
        </div>
      </section>
</template>

<script setup>

const cardStyle  = ref({})
const shineStyle = ref({})

const onMouseMove = (e) => {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width  - 0.5
  const y = (e.clientY - rect.top)  / rect.height - 0.5

  cardStyle.value = {
    transform: `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg) scale(1.01)`,
    transition: 'transform 0.1s ease',
  }
  shineStyle.value = {
    opacity: '1',
    background: `radial-gradient(circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px,
                  rgba(255,255,255,0.12) 0%, transparent 60%)`,
  }
}

const onMouseLeave = () => {
  cardStyle.value  = { transform: 'perspective(1000px) rotateY(0) rotateX(0) scale(1)', transition: 'transform 0.5s ease' }
  shineStyle.value = { opacity: '0' }
}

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


</style>
