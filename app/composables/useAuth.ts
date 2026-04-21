// composables/useAuth.ts

import type { RouteLocationRaw } from 'vue-router'

interface LoginCredentials {
  email: string
  password: string
}

interface AuthUser {
  id: number
  name: string
  email: string
  roles?: { name: string }[]
}

interface FetchMeResponseData {
  user: AuthUser
}

export const useAuth = () => {
  const store  = useAuthStore()
  const router = useRouter()
  const api    = useApiClient()
  const toast  = useToast()

  const tokenCookie = useCookie('auth_token', {
    maxAge:   60 * 60 * 24 * 7,
    sameSite: 'lax',
    secure:   false,
  })

  // =====================
  // PRIVATE
  // =====================

  async function _clearSession(
    redirectTo: RouteLocationRaw = '/auth/login'
  ): Promise<void> {
    tokenCookie.value = null
    store.clear()
    await router.push(redirectTo)
  }

  const redirectToDashboard = async (user: AuthUser) => {
    const roles = user.roles?.map((r) => r.name) ?? []

    if (roles.includes('super-admin') || roles.includes('admin')) {
      await router.push('/admin/dashboard')
    } else if (roles.includes('owner')) {
      await router.push('/owner/dashboard')
    } else {
      await router.push('/dashboard')
    }
  }

  // =====================
  // PUBLIC
  // =====================

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await api.post<{ user: AuthUser; token: string }>('/login', credentials)

      if (!response.success) {
        toast.error({ title: 'Échec', message: response.message ?? 'Identifiants incorrects' })
        return { success: false }
      }

      // Sauvegarder le token
      tokenCookie.value = response.data.token

      // Sauvegarder l'utilisateur
      store.setUser(response.data.user)

      toast.success({ title: 'Connexion réussie !', message: `Bienvenue ${response.data.user.name}` })

      await redirectToDashboard(response.data.user)

      return { success: true }

    } catch (error: any) {
      console.error('Login error:', error)
      toast.error({ title: 'Erreur', message: error.message ?? 'Une erreur est survenue' })
      return { success: false }
    }
  }

  const fetchMe = async (): Promise<void> => {
    try {
      const response = await api.get<FetchMeResponseData>('/me')

      if (response.success) {
        store.setUser(response.data.user)
        return
      }
    } catch {}

    await _clearSession()
  }

  const logout = async () => {
    try {
      await api.post('/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      tokenCookie.value = null
      store.clear()
      toast.success({ title: 'Déconnexion réussie', message: '' })
      await router.push('/')
    }
  }

  // =====================
  // COMPUTED
  // =====================

  const isAuthenticated = computed<boolean>(() => !!store.user)
  const currentUser     = computed<AuthUser | null>(() => store.user ?? null)

  return {
    login,
    logout,
    fetchMe,
    isAuthenticated,
    currentUser,
  }
}