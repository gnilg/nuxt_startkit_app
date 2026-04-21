// composables/useAuthUser.ts
export const useAuthUser = () => {
  const store = useAuthStore()

  const user = computed(() => store.user)
  const isLoggedIn = computed(() => store.isAuthenticated)

  // Méthodes de vérification des rôles
  const hasRole = (role: string) => store.hasRole(role)
  const hasAnyRole = (roles: string[]) => store.hasAnyRole(roles)
  const hasAllRoles = (roles: string[]) => store.hasAllRoles(roles)

  // Méthodes de vérification des permissions
  const can = (permission: string) => store.can(permission)
  const canAny = (permissions: string[]) => store.canAny(permissions)
  const canAll = (permissions: string[]) => store.canAll(permissions)

  return {
    user,
    isLoggedIn,
    hasRole,
    hasAnyRole,
    hasAllRoles,
    can,
    canAny,
    canAll,
  }
}