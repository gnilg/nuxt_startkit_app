<template>
  <div class="flex items-center justify-between px-6 pt-2 pb-4">
    <h2 class="text-xl font-bold text-gray-800 dark:text-white">
      Liste des Plats
    </h2>
    <BaseButton 
      
      icon="plus" 
      @click="openDrawer()"
    >
      Ajouter un plat
    </BaseButton>
  </div>

  <DashboardDataTable
    :value="dishes"
    :columns="columns"
    :rows="5"
    :loading="fetching"
  >
    <template #toolbar>
      <h3 class="text-sm font-bold text-gray-700 dark:text-gray-300">
        Plats disponibles
      </h3>
    </template>
    
    <template #actions="{ data }">
      <div class="flex items-center gap-1">
        <button
         
          class="flex h-8 w-8 items-center justify-center rounded-lg
                 text-gray-400 hover:bg-blue-50 hover:text-blue-600
                 dark:hover:bg-blue-950 dark:hover:text-blue-400
                 transition-all duration-200"
          title="Modifier"
          @click="openDrawer(data)"
        >
          <i class="pi pi-pencil text-sm" />
        </button>
        
        <button
          
          class="flex h-8 w-8 items-center justify-center rounded-lg
                 text-gray-400 hover:bg-red-50 hover:text-red-600
                 dark:hover:bg-red-950 dark:hover:text-red-400
                 transition-all duration-200"
          title="Supprimer"
          @click="confirmDelete(data)"
        >
          <i class="pi pi-trash text-sm" />
        </button>
      </div>
    </template>
  </DashboardDataTable>

  <!-- Drawer Création/Édition -->
  <Drawer
    v-model:visible="visible"
    position="right"
    :header="editingId ? 'Modifier le plat' : 'Ajouter un plat'"
    class="w-full sm:w-[32rem]"
  >
    <form @submit.prevent="submitForm" class="flex flex-col gap-5 p-1">
      <FormBaseInput 
        v-model="form.name" 
        label="Nom du plat" 
        placeholder="Ex: Poulet braisé"
        required
      />
      
      <FormBaseInput 
        v-model.number="form.quantity" 
        label="Quantité disponible" 
        type="number" 
        min="0"
        placeholder="0"
      />

      <FormBaseInput 
        v-model.number="form.current_price" 
        label="Prix Actuelle (FCFA)" 
        type="number" 
        min="0"
        placeholder="0"
        required
      />
      
      <FormBaseInput 
        v-model.number="form.price" 
        label="Prix (FCFA)" 
        type="number" 
        min="0"
        placeholder="0"
        required
      />
      
      <FormBaseInput 
        v-model.number="form.price_initial" 
        label="Prix initial (FCFA)" 
        type="number" 
        min="0"
        placeholder="0"
      />
      
      <FormBaseInput 
        v-model.number="form.price_min" 
        label="Prix minimum (FCFA)" 
        type="number" 
        min="0"
        placeholder="0"
      />
      
      <FormBaseInput 
        v-model="form.duration_hours" 
        label="Durée de préparation"
        placeholder="Ex: 30 min"
      />
      
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
          Description
        </label>
        <textarea
          v-model="form.description"
          rows="4"
          placeholder="Décrivez le plat..."
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm
                 focus:border-orange-500 focus:outline-none focus:ring-2
                 focus:ring-orange-500/20 dark:border-neutral-700
                 dark:bg-neutral-800 dark:text-white resize-none"
        />
      </div>

      <div class="flex gap-3 mt-2">
        <button
          type="button"
          @click="closeDrawer"
          :disabled="loading"
          class="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm
                 font-semibold text-gray-600 hover:bg-gray-50
                 dark:border-neutral-700 dark:text-gray-400
                 dark:hover:bg-neutral-800 transition
                 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Annuler
        </button>
        <button
          type="submit"
          :disabled="loading"
          class="flex-1 inline-flex items-center justify-center gap-2
                 rounded-xl bg-orange-500 py-2.5 text-sm font-semibold
                 text-white hover:bg-orange-600 disabled:opacity-60
                 disabled:cursor-not-allowed transition-all duration-200"
        >
          <i v-if="loading" class="pi pi-spin pi-spinner text-sm" />
          <span>{{ loading ? 'Enregistrement…' : 'Enregistrer' }}</span>
        </button>
      </div>
    </form>
  </Drawer>

  <!-- Dialog Confirmation Suppression -->
  <Dialog 
    v-model:visible="deleteDialogVisible" 
    modal 
    header="Confirmer la suppression"
    :style="{ width: '450px' }"
  >
    <div class="flex items-center gap-3">
      <div class="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/40">
        <i class="pi pi-exclamation-triangle text-xl text-red-600 dark:text-red-400" />
      </div>
      <div>
        <p class="text-sm font-medium text-gray-900 dark:text-white">
          Êtes-vous sûr de vouloir supprimer ce plat ?
        </p>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {{ dishToDelete?.name }}
        </p>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-2 justify-end">
        <button
          @click="deleteDialogVisible = false"
          :disabled="deleting"
          class="rounded-lg px-4 py-2 text-sm font-medium text-gray-600
                 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-neutral-800
                 transition disabled:opacity-60"
        >
          Annuler
        </button>
        <button
          @click="deleteDish"
          :disabled="deleting"
          class="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2
                 text-sm font-medium text-white hover:bg-red-700 transition
                 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <i v-if="deleting" class="pi pi-spin pi-spinner text-sm" />
          <span>{{ deleting ? 'Suppression…' : 'Supprimer' }}</span>
        </button>
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import Drawer from 'primevue/drawer'
import Dialog from 'primevue/dialog'


const { create, update, remove, getAll } = useProduct()
const { can } = useAuthUser()
const toast = useToast()

// ── Colonnes ──────────────────────────────────────────────
const columns = [
  { field: 'name',           header: 'Nom du plat'  },
  { field: 'quantity',       header: 'Quantité'     },
  { field: 'current_price',          header: 'Prix (FCFA)'  },
  { field: 'duration_hours', header: 'Durée'        },
]

// ── Données ───────────────────────────────────────────────
const dishes   = ref<Awaited<ReturnType<typeof getAll>>>([])
const fetching = ref(false)

const loadDishes = async () => {
  fetching.value = true
  try {
    dishes.value = await getAll()
  } catch (error: any) {
    console.error('Error loading dishes:', error)
    toast.error({title: "Erreur de chargemenent" , message:'Impossible de charger les plats'})
  } finally {
    fetching.value = false
  }
}

onMounted(loadDishes)

// ── Drawer Création/Édition ───────────────────────────────
const visible   = ref(false)
const loading   = ref(false)
const editingId = ref<number | null>(null)

const defaultForm = () => ({
  name:           '',
  quantity:       0,
  current_price:  0,
  price:          0,
  price_initial:  0,
  price_min:      0,
  duration_hours: '',
  description:    '',
})

const form = reactive(defaultForm())

const openDrawer = (dish?: typeof dishes.value[0]) => {
  if (dish) {
    editingId.value = dish.id
    Object.assign(form, {
      name:           dish.name,
      quantity:       dish.quantity,
      price:          dish.price,
      curerent_price: dish.current_price,
      price_initial:  dish.price_initial,
      price_min:      dish.price_min,
      duration_hours: dish.duration_hours,
      description:    dish.description ?? '',
    })
  } else {
    editingId.value = null
    Object.assign(form, defaultForm())
  }
  visible.value = true
}

const closeDrawer = () => {
  visible.value   = false
  editingId.value = null
  Object.assign(form, defaultForm())
}

const submitForm = async () => {
  // Validation basique
  if (!form.name.trim()) {
    toast.error({title: 'Error' , message: 'Validation échouée: Le nom du plat est requis '})
    return
  }

  if (form.price <= 0) {
     toast.error({title: 'Error' , message: 'Validation échouée: Le prix doit être supérieur à 0 '})
    return
  }

  loading.value = true
 

  try {
    const result = editingId.value
      ? await update(editingId.value, { ...form })
      : await create({ ...form })

    if (result.success) {
       toast.success({title: "editingId.value ? 'Plat modifié !' : 'Plat créé !" , message: `${form.name} a été ${editingId.value ? 'modifié' : 'ajouté'} avec succès`})
      closeDrawer()
      await loadDishes()
    } else {
      toast.error({title: "Échec de l\'opération" , message: result.message ?? 'Une erreur est survenue'})
    }
  } catch (error: any) {
    console.error('Submit error:', error)
     toast.error({title: "Erreur" , message: error.message ?? 'Une erreur est survenue'})
  } finally {
    loading.value = false
  }
}

// ── Suppression ───────────────────────────────────────────
const deleteDialogVisible = ref(false)
const dishToDelete = ref<typeof dishes.value[0] | null>(null)
const deleting = ref(false)

const confirmDelete = (dish: typeof dishes.value[0]) => {
  dishToDelete.value = dish
  deleteDialogVisible.value = true
}

const deleteDish = async () => {
  if (!dishToDelete.value) return

  deleting.value = true
  
  try {
    const result = await remove(dishToDelete.value.id)

    if (result.success) {
       toast.success({title: "Plat supprimé !" , message: `${dishToDelete.value.name} a été supprimé`})
      deleteDialogVisible.value = false
      dishToDelete.value = null
      await loadDishes()
    } else {
      toast.error({title: "Échec de la suppression" , message: result.message ?? 'Une erreur est survenue'})
    }
  } catch (error: any) {
    console.error('Delete error:', error)
    toast.error({title: "Érreur" , message: result.message ?? 'Une erreur est survenue'})
   
  } finally {
    deleting.value = false
  }
}
</script>