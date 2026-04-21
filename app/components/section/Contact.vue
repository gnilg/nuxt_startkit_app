<template>
  <section id="contact" class="bg-gray-50 dark:bg-neutral-950 py-24">
    <div class="mx-auto max-w-5xl px-6">

      <!-- ── Titre ──────────────────────────────────────────────────────────── -->
      <div class="text-center mb-14">
        <span class="inline-block rounded-full border border-orange-200 bg-orange-50
                     px-4 py-1.5 text-xs font-bold uppercase tracking-widest
                     text-orange-600 mb-4 dark:border-orange-900 dark:bg-orange-950/30">
          Contact
        </span>
        <h2 class="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Contactez-nous
        </h2>
        <p class="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Une question, une suggestion ou un besoin spécifique ?
          Notre équipe vous répond rapidement.
        </p>
      </div>

      <div class="flex w-full flex-col gap-8 md:flex-row">

        <!-- ── Formulaire ───────────────────────────────────────────────────── -->
        <form
          class="flex-1 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm
                 dark:border-neutral-800 dark:bg-neutral-900"
          @submit.prevent="submit"
        >
          <div class="grid gap-5 sm:grid-cols-2">

            <!-- Nom -->
            <div>
              <label class="field-label">Nom complet</label>
              <input
                v-model="form.name"
                type="text"
                placeholder="Jean Dupont"
                :class="inputClass(errors.name)"
              />
              <p v-if="errors.name" class="field-error">{{ errors.name }}</p>
            </div>

            <!-- Email -->
            <div>
              <label class="field-label">Adresse email</label>
              <input
                v-model="form.email"
                type="email"
                placeholder="email@exemple.com"
                :class="inputClass(errors.email)"
              />
              <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
            </div>
          </div>

          <!-- Sujet -->
          <div class="mt-5">
            <label class="field-label">Sujet</label>
            <select
              v-model="form.subject"
              :class="inputClass(errors.subject)"
            >
              <option value="" disabled>Choisissez un sujet</option>
              <option value="info">Demande d'information</option>
              <option value="support">Support technique</option>
              <option value="feature">Fonctionnalité personnalisée</option>
              <option value="partnership">Partenariat</option>
            </select>
            <p v-if="errors.subject" class="field-error">{{ errors.subject }}</p>
          </div>

          <!-- Message -->
          <div class="mt-5">
            <label class="field-label">Message</label>
            <textarea
              v-model="form.message"
              rows="5"
              placeholder="Décrivez votre besoin..."
              :class="inputClass(errors.message)"
              class="resize-none"
            />
            <p v-if="errors.message" class="field-error">{{ errors.message }}</p>
          </div>

          <!-- Compteur de caractères -->
          <p class="mt-1.5 text-right text-xs text-gray-400">
            {{ form.message.length }} / 1000
          </p>

          <!-- Bouton -->
          <button
            type="submit"
            :disabled="isSubmitting"
            class="mt-6 flex w-full items-center justify-center gap-2
                   rounded-xl bg-primary py-3.5 text-sm font-semibold
                   text-white shadow-md shadow-orange-200/60
                   hover:bg-orange-600 hover:scale-[1.02] active:scale-100
                   disabled:opacity-60 disabled:cursor-not-allowed
                   transition-all duration-200 dark:shadow-orange-900/30"
          >
            <i v-if="isSubmitting" class="pi pi-spin pi-spinner text-sm" />
            <i v-else class="pi pi-send text-sm" />
            {{ isSubmitting ? 'Envoi en cours...' : 'Envoyer le message' }}
          </button>

          <!-- Succès -->
          <Transition name="fade">
            <div
              v-if="success"
              class="mt-4 flex items-center gap-3 rounded-xl border border-green-200
                     bg-green-50 px-4 py-3 text-sm text-green-700
                     dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
            >
              <i class="pi pi-check-circle text-base flex-shrink-0" />
              Message envoyé ! Nous vous répondrons sous 24h.
            </div>
          </Transition>

        </form>

        <!-- ── Contact direct ────────────────────────────────────────────────── -->
        <div class="flex w-full flex-col justify-between rounded-2xl
                    bg-gray-900 p-8 text-white md:w-80 dark:bg-neutral-800">

          <div>
            <div class="mb-6 flex h-12 w-12 items-center justify-center
                        rounded-2xl bg-primary shadow-lg shadow-primary/30">
              <i class="pi pi-comments text-white text-lg" />
            </div>

            <h3 class="mb-3 text-xl font-bold">Contact direct</h3>
            <p class="text-sm text-gray-400 leading-relaxed mb-8">
              Besoin d'une réponse rapide ?
              Contactez-nous directement via WhatsApp ou email.
            </p>

            <!-- WhatsApp -->
            <a
              href="https://wa.me/22898394362"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 rounded-xl bg-green-500 px-5 py-3.5
                     text-sm font-semibold text-white hover:bg-green-600
                     hover:scale-105 active:scale-100 transition-all duration-200
                     shadow-md shadow-green-500/30 mb-3"
            >
              <i class="pi pi-whatsapp text-base" />
              Discuter sur WhatsApp
            </a>

            <!-- Email -->
            <a
              href="mailto:contact@restoza.com"
              class="flex items-center gap-3 rounded-xl border border-white/10
                     bg-white/5 px-5 py-3.5 text-sm font-semibold text-white
                     hover:bg-white/10 hover:scale-105 active:scale-100
                     transition-all duration-200"
            >
              <i class="pi pi-envelope text-base" />
              contact@restoza.com
            </a>
          </div>

          <!-- Infos disponibilité -->
          <div class="mt-10 space-y-3 border-t border-white/10 pt-6">
            <div class="flex items-center gap-3 text-sm text-gray-400">
              <i class="pi pi-calendar text-orange-400 text-sm flex-shrink-0" />
              Lundi – Samedi
            </div>
            <div class="flex items-center gap-3 text-sm text-gray-400">
              <i class="pi pi-clock text-orange-400 text-sm flex-shrink-0" />
              Réponse sous 24h
            </div>
            <div class="flex items-center gap-3 text-sm text-gray-400">
              <i class="pi pi-map-marker text-orange-400 text-sm flex-shrink-0" />
              Lomé, Togo
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import axios from 'axios'

// ── État du formulaire ────────────────────────────────────────────────────────

const form = reactive({
  name:    '',
  email:   '',
  subject: '',
  message: '',
})

const errors      = reactive({ name: '', email: '', subject: '', message: '' })
const isSubmitting = ref(false)
const success      = ref(false)

// ── Validation ────────────────────────────────────────────────────────────────

const validate = (): boolean => {
  errors.name    = form.name.trim()    ? '' : 'Le nom est requis'
  errors.email   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ? '' : 'Email invalide'
  errors.subject = form.subject        ? '' : 'Veuillez choisir un sujet'
  errors.message = form.message.trim().length >= 10
    ? '' : 'Le message doit contenir au moins 10 caractères'
  return !Object.values(errors).some(Boolean)
}

// ── Soumission ────────────────────────────────────────────────────────────────

const submit = async () => {
  success.value = false
  if (!validate()) return

  isSubmitting.value = true
  try {
    await axios.post(('contact.send'), { ...form })
    success.value = true
    Object.assign(form, { name: '', email: '', subject: '', message: '' })
    Object.assign(errors, { name: '', email: '', subject: '', message: '' })
  } catch (e: any) {
    // Erreurs de validation Laravel
    const serverErrors = e.response?.data?.errors ?? {}
    Object.keys(serverErrors).forEach(key => {
      if (key in errors) (errors as any)[key] = serverErrors[key][0]
    })
  } finally {
    isSubmitting.value = false
  }
}

// ── Styles ────────────────────────────────────────────────────────────────────

const inputClass = (error: string) => [
  'w-full rounded-xl border px-4 py-3 text-sm outline-none',
  'bg-gray-50 dark:bg-neutral-800 dark:text-white',
  'placeholder:text-gray-400 transition-all duration-200',
  error
    ? 'border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100'
    : 'border-gray-200 dark:border-neutral-700 focus:border-primary focus:ring-2 focus:ring-orange-100',
].join(' ')
</script>

<style scoped>
.field-label {
  @apply block text-xs font-semibold uppercase tracking-wider
         text-gray-500 dark:text-gray-400 mb-1.5;
}
.field-error {
  @apply mt-1 text-xs text-red-500;
}

.fade-enter-active,
.fade-leave-active { transition: opacity .3s ease; }
.fade-enter-from,
.fade-leave-to     { opacity: 0; }
</style>
