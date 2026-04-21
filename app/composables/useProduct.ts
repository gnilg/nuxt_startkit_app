interface Product {
  name:           string
  quantity:       number
  price:          number
  current_price:  number
  price_min:      number
  price_initial:  number
  duration_hours: string
  description?:   string
}

interface ProductItem extends Product {
  id: number
}

export const useProduct = () => {
  const api   = useApiClient()
  const toast = useToast()

  // ── GetAll ────────────────────────────────────────────────
  const getAll = async (): Promise<ProductItem[]> => {
    try {
      const response = await api.get<{ products: ProductItem[] }>('/product')
      if (response.success) return response.data ?? []
      return []
    } catch {
      toast.error({ title: 'Erreur', message: 'Impossible de récupérer les produits' })
      return []
    }
  }

  // ── Create ────────────────────────────────────────────────
  const create = async (product: Product): Promise<{ success: boolean }> => {
    try {
      const response = await api.post('/products', product)
      if (response.success) {
        toast.success({ title: 'Succès', message: 'Produit créé avec succès' })
        return { success: true }
      }
      return { success: false }
    } catch {
      toast.error({ title: 'Erreur', message: 'Impossible de créer le produit' })
      return { success: false }
    }
  }

  // ── Update ────────────────────────────────────────────────
  const update = async (id: number, product: Partial<Product>): Promise<{ success: boolean }> => {
    try {
      const response = await api.put(`/product/${id}`, product)
      if (response.success) {
        toast.success({ title: 'Succès', message: 'Produit mis à jour' })
        return { success: true }
      }
      return { success: false }
    } catch {
      toast.error({ title: 'Erreur', message: 'Impossible de modifier le produit' })
      return { success: false }
    }
  }

  // ── Delete ────────────────────────────────────────────────
  const remove = async (id: number): Promise<{ success: boolean }> => {
    try {
      const response = await api.delete(`/products/${id}`)
      if (response.success) {
        toast.success({ title: 'Succès', message: 'Produit supprimé' })
        return { success: true }
      }
      return { success: false }
    } catch {
      toast.error({ title: 'Erreur', message: 'Impossible de supprimer le produit' })
      return { success: false }
    }
  }

  return { getAll, create, update, remove }
}