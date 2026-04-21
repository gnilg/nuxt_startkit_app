<template>
    <footer class="border-t bg-gray-900 text-gray-400 dark:border-neutral-800">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6">

        <!-- Grille colonnes -->
        <div class="grid grid-cols-2 gap-10 md:grid-cols-4 mb-12">

          <!-- Marque -->
          <div class="col-span-2 md:col-span-1">
            <div class="flex items-center gap-3 mb-4">
              <div class="flex h-9 w-9 items-center justify-center rounded-xl
                          bg-primary text-white font-black text-lg">
                R
              </div>
              <span class="text-lg font-bold text-white">Restoza</span>
            </div>
            <p class="text-sm leading-relaxed text-gray-500 mb-5">
              La plateforme de gestion pensée pour les restaurateurs modernes.
            </p>
            <!-- Réseaux sociaux -->
            <div class="flex gap-3">
                <a
                v-for="social in socials"
                :key="social.label"
                :href="social.href"
                class="flex h-9 w-9 items-center justify-center rounded-lg
                       border border-neutral-800 text-gray-500
                       hover:border-primary hover:text-primary
                       transition-all duration-200"
                :aria-label="social.label"
              >
                <i :class="social.icon" class="text-sm" />
              </a>
            </div>
          </div>

          <!-- Colonne Produit -->
          <div>
            <h4 class="text-xs font-bold uppercase tracking-widest text-gray-300 mb-4">
              Produit
            </h4>
            <ul class="space-y-3 text-sm">
              <li v-for="link in footerLinks.produit" :key="link.label">
                <a :href="link.href"
                   class="hover:text-white transition-colors duration-200">
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Colonne Entreprise -->
          <div>
            <h4 class="text-xs font-bold uppercase tracking-widest text-gray-300 mb-4">
              Entreprise
            </h4>
            <ul class="space-y-3 text-sm">
              <li v-for="link in footerLinks.entreprise" :key="link.label">
                <a :href="link.href"
                   class="hover:text-white transition-colors duration-200">
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Newsletter -->
          <div>
            <h4 class="text-xs font-bold uppercase tracking-widest text-gray-300 mb-4">
              Newsletter
            </h4>
            <p class="text-sm text-gray-500 mb-3">
              Recevez nos nouveautés chaque mois.
            </p>
            <div class="flex gap-2">
              <input
                v-model="newsletterEmail"
                type="email"
                placeholder="votre@email.com"
                class="flex-1 min-w-0 rounded-lg border border-neutral-800 bg-neutral-900
                       px-3 py-2 text-sm text-white placeholder:text-gray-600
                       focus:border-primary focus:outline-none transition"
              />
              <button
                @click="submitNewsletter"
                class="rounded-lg bg-primary px-3 py-2 text-sm font-semibold
                       text-white hover:bg-orange-600 transition flex-shrink-0"
              >
                <i class="pi pi-send text-xs" />
              </button>
            </div>
          </div>
        </div>

        <!-- Bas du footer -->
        <div class="flex flex-col sm:flex-row items-center justify-between
                    gap-4 border-t border-neutral-800 pt-8 text-xs">
          <p>© 2026 Restoza — v1.0.1 · By Ph03</p>
          <div class="flex gap-6">
            <a href="#" class="hover:text-white transition">Confidentialité</a>
            <a href="#" class="hover:text-white transition">CGU</a>
            <a href="#" class="hover:text-white transition">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
</template>
<script setup >

import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'

const footerLinks = {
  produit:    [
    { label: 'Fonctionnalités', href: '#fonctionnalite' },
    { label: 'Abonnements',     href: '#abonnement'     },
    { label: 'Nouveautés',      href: '#nouveaute'      },
    { label: 'Changelog',       href: '#'               },
  ],
  entreprise: [
    { label: 'À propos',   href: '#' },
    { label: 'Contact',    href: '#contact' },
    { label: 'Blog',       href: '#' },
    { label: 'Partenaires',href: '#' },
  ],
}
const socials = [
  { label: 'Twitter',   href: '#', icon: 'pi pi-twitter'  },
  { label: 'Instagram', href: '#', icon: 'pi pi-instagram' },
  { label: 'LinkedIn',  href: '#', icon: 'pi pi-linkedin'  },
]

const newsletterEmail = ref('')
const submitNewsletter = () => {
  if (!newsletterEmail.value) return
  newsletterEmail.value = ''
}

</script>
