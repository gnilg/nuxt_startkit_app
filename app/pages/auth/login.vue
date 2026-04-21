<template>
  <AuthNavbar />

  <div class="min-h-screen bg-gray-50 dark:bg-neutral-900 flex items-center justify-center">
    <div class="w-full max-w-md">

      <div class="text-center mb-8">
        <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl
                    bg-primary text-white font-black text-xl shadow-lg mb-4">
          R
        </div>
        <h1 class="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Bon retour !
        </h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Connectez-vous à votre espace Restoza
        </p>
      </div>

      <form
        @submit.prevent="submit"
        class="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm
               border border-gray-100 dark:border-neutral-800 p-8"
      >
        <FormBaseInput
          v-model="form.email"
          label="Adresse email"
          type="email"
          placeholder="vous@example.com"
          :error="getError('email')"
          required
          class="mb-3"
        />

        <FormBaseInput
          v-model="form.password"
          label="Mot de passe"
          type="password"
          :error="getError('password')"
          class="mb-6"
        />

        <BaseButton
          type="submit"
          :loading="loading"
          icon="sign-in"
          class="w-full"
        >
          Se connecter
        </BaseButton>
      </form>

      <p class="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Pas encore de compte ?
        <NuxtLink
          to="/auth/register"
          class="font-semibold text-primary hover:text-primary/70 transition-colors ml-1"
        >
          Créer un compte
        </NuxtLink>
      </p>

    </div>
  </div>
</template>

<script setup lang="ts">
import { useFormErrors } from '@/composables/useFormErrors'

definePageMeta({
  middleware: 'guest'
})


const auth = useAuth()

const form = reactive({
  email: '',
  password: '',
})

const errors = ref<Record<string, string[]>>({})
const loading = ref(false)
const { getError } = useFormErrors(() => errors.value)

const submit = async () => {
  loading.value = true
  errors.value = {}


  try {
    await auth.login(form)
  } catch (error: any) {
    if (error.response?.status === 422) {
      errors.value = error.response.data.errors
    }
  } finally {
    loading.value = false
  }
}


</script>