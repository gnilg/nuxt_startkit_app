import { defineStore } from 'pinia'

interface Role {
  id: number
  name: string
  guard_name: string
}

interface Permission {
  id: number
  name: string
  guard_name: string
}

interface User {
  id: number
  email: string
  name: string
  email_verified_at?: string
  roles: Role[]
  permissions: Permission[]
  subscription?: {
    plan_name: string
    ends_at: string
  }
  pendingOrders?: number
  notPaidOrders?: number
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    initialized: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    
    // Extraire les noms des rôles depuis les objets
    userRoles: (state) => state.user?.roles?.map(role => role.name) ?? [],
    
    // Extraire les noms des permissions depuis les objets
    userPermissions: (state) => state.user?.permissions?.map(permission => permission.name) ?? [],
    
    // Premier rôle (compatibilité avec votre code existant)
    userRole: (state) => state.user?.roles?.[0]?.name ?? null,
  },

  actions: {
    setUser(user: User) {
      this.user = user
      this.initialized = true
    },

    clear() {
      this.user = null
      this.initialized = false
    },

    /**
     * Récupérer l'utilisateur depuis l'API
     */
    async fetchMe() {
    return this.user
     
    },

    /**
     * Vérifier si l'utilisateur a un rôle
     */
    hasRole(role: string): boolean {
      return this.userRoles.includes(role)
    },

    /**
     * Vérifier si l'utilisateur a au moins un des rôles (OU)
     */
    hasAnyRole(roles: string[]): boolean {
      return roles.some(role => this.userRoles.includes(role))
    },

    /**
     * Vérifier si l'utilisateur a tous les rôles (ET)
     */
    hasAllRoles(roles: string[]): boolean {
      return roles.every(role => this.userRoles.includes(role))
    },

    /**
     * Vérifier si l'utilisateur a une permission
     */
    can(permission: string): boolean {
      return this.userPermissions.includes(permission)
    },

    /**
     * Vérifier si l'utilisateur a au moins une des permissions (OU)
     */
    canAny(permissions: string[]): boolean {
      return permissions.some(permission => this.userPermissions.includes(permission))
    },

    /**
     * Vérifier si l'utilisateur a toutes les permissions (ET)
     */
    canAll(permissions: string[]): boolean {
      return permissions.every(permission => this.userPermissions.includes(permission))
    },
  },

  persist: true
})