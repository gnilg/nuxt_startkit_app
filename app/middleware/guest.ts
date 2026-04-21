// middleware/guest.ts
export default defineNuxtRouteMiddleware(async () => {
  const auth = useAuthStore()

  // 🔥 charger user si pas encore fait
  if (!auth.initialized) {
    await auth.fetchMe()
  }

  // 🔥 si déjà connecté → rediriger
  if (auth.isAuthenticated) {
    return navigateTo('/users/dashboard')
  }
})