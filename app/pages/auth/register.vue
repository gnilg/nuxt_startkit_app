<template>
  <AuthNavbar/>

  <div class="min-h-screen bg-gray-50 dark:bg-neutral-900 flex items-center justify-center ">
    <div class="w-full max-w-md">

      <!-- Header -->
      <div class="text-center mb-8">
        <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl
                    bg-primary text-white font-black text-xl shadow-lg mb-4">
          R
        </div>

        <h1 class="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Créer un compte
        </h1>

        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Rejoingnez restoza et gérez votre restaurant
        </p>
      </div>

      <!-- Card -->
      <form
        @submit.prevent="submit"
        class="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm
               border border-gray-100 dark:border-neutral-800 p-8"
      >
        <FormBaseInput
          v-model="form.name"
          label="Nom Complet"
          placeholder="Jean Dupont"
          :error="getError('name')"
          required
          class="mb-3"
        />

        <!-- Email -->
        <FormBaseInput
          v-model="form.email"
          label="ADRESSE EMAIL"
          placeholder="vous@example.com"
          :error="getError('email')"
          required
          class="mb-3"
        />

        <!-- Password -->
        <FormBaseInput
          v-model="form.password"
          label="MOT DE PASSE"
          type="password"
          :error="getError('password')"
          placeholder="8 caractèrs minimum"
          class="mb-4"
        />

        <FormBaseInput
          v-model="form.confirmpPassword"
          label="CONFIRMER LE MOT DE PASSE"
          type="password"
          placeholder="Répétez le mot de passe"
          :error="getError('confirmPassword')"
          class="mb-4"
        />

        <!-- Button -->
        <!-- <PrimeButton
          type="submit"
          class="w-full"
          :loading="loading"
          label="Se connecter"
        /> -->

        <BaseButton icon="sign-in" class="w-full"> S'Inscrire</BaseButton>
      </form>

      <!-- Register link -->
      <p class="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Déjà un compte ?
        <NuxtLink
          to="/auth/login"
          class="font-semibold text-primary hover:text-primary/70 transition-colors ml-1"
        >
          Se connecter
        </NuxtLink>
      </p>

    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'
import { useFormErrors } from '@/composables/useFormErrors'

const form = reactive({
  email: '',
  password: '',
  errors: {}
})

const loading = ref(false)

// ⚠️ important → passer une fonction
const { getError } = useFormErrors(() => form.errors)

const submit = async () => {
  loading.value = true
  form.errors = {}

  try {
    await axios.post('http://localhost:8000/api/login', {
      email: form.email,
      password: form.password
    })

    // succès → redirection
    // navigateTo('/dashboard')

  } catch (error) {
    if (error.response?.status === 422) {
      form.errors = error.response.data.errors
    }
  } finally {
    loading.value = false
  }
}
</script>