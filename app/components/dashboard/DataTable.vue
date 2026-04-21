<template>
  <div class="rounded-2xl border border-gray-100 bg-white overflow-hidden
              dark:border-neutral-800 dark:bg-neutral-900">

    <!-- ── Toolbar ────────────────────────────────────────────────────────── -->
    <div class="flex items-center justify-between px-5 py-4 border-b
                border-gray-100 dark:border-neutral-800">

      <!-- Slot toolbar gauche — ex: bouton "Ajouter" -->
      <div class="flex items-center gap-3">
        <slot name="toolbar" />
      </div>

      <!-- Recherche globale -->
      <!-- ✅ IconField + InputIcon — syntaxe PrimeVue v4 -->
      <IconField>
        <InputIcon class="pi pi-search" />
        <InputText
          v-model="filters.global.value"
          placeholder="Rechercher..."
          class="w-56 text-sm"
        />
      </IconField>
    </div>

    <!-- ── DataTable ──────────────────────────────────────────────────────── -->
    <DataTable
      v-model:filters="filters"
      :value="value"
      paginator
      :rows="rows"
      :rowsPerPageOptions="rowsPerPageOptions"
      dataKey="id"
      filterDisplay="row"
      :pt="datatableTheme"
      class="text-sm"
    >
      <!-- État vide personnalisé -->
      <template #empty>
        <div class="flex flex-col items-center justify-center py-16 text-gray-400
                    dark:text-neutral-600">
          <i class="pi pi-inbox text-4xl mb-3 opacity-40" />
          <p class="text-sm font-medium">Aucun résultat trouvé</p>
          <p class="text-xs mt-1 opacity-70">
            Essayez de modifier vos filtres de recherche
          </p>
        </div>
      </template>

      <!-- Colonnes dynamiques -->
      <Column
        v-for="col in columns"
        :key="col.field"
        :field="col.field"
        :header="col.header"
        :showFilterMenu="false"
        :style="col.style ?? 'min-width: 8rem'"
        :sortable="col.sortable ?? true"
        filter
        filterPlaceholder="Filtrer..."
      >
        <template #body="{ data }">
          <slot :name="`body-${col.field}`" :data="data">
            {{ data[col.field] }}
          </slot>
        </template>

        <template #filter="{ filterModel, filterCallback }">
          <slot
            :name="`filter-${col.field}`"
            :filterModel="filterModel"
            :filterCallback="filterCallback"
          >
            <InputText
              v-model="filterModel.value"
              @input="filterCallback()"
              placeholder="Filtrer..."
              class="w-full text-sm"
            />
          </slot>
        </template>
      </Column>

      <!-- Colonne Actions -->
      <Column
        v-if="hasActions"
        header="Actions"
        :style="{ minWidth: '10rem' }"
        :showFilterMenu="false"
      >
        <template #body="{ data }">
          <slot name="actions" :data="data">
            <div class="flex items-center gap-1">
              <button
                class="flex h-8 w-8 items-center justify-center rounded-lg
                       text-gray-400 hover:bg-blue-50 hover:text-blue-600
                       dark:hover:bg-blue-950 dark:hover:text-blue-400
                       transition-all duration-200"
                @click="$emit('edit', data)"
                title="Modifier"
              >
                <i class="pi pi-pencil text-sm" />
              </button>
              <button
                class="flex h-8 w-8 items-center justify-center rounded-lg
                       text-gray-400 hover:bg-red-50 hover:text-red-600
                       dark:hover:bg-red-950 dark:hover:text-red-400
                       transition-all duration-200"
                @click="$emit('delete', data)"
                title="Supprimer"
              >
                <i class="pi pi-trash text-sm" />
              </button>
            </div>
          </slot>
        </template>
      </Column>

    </DataTable>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { FilterMatchMode } from '@primevue/core/api'
import DataTable  from 'primevue/datatable'
import Column     from 'primevue/column'
import InputText  from 'primevue/inputtext'
import IconField  from 'primevue/iconfield'
import InputIcon  from 'primevue/inputicon'

// ── Props ─────────────────────────────────────────────────────────────────────

const props = defineProps({
  value:              { type: Array,   required: true },
  columns:            { type: Array,   required: true },
  rows:               { type: Number,  default: 10 },
  rowsPerPageOptions: { type: Array,   default: () => [5, 10, 20, 50] },
  // ✅ Permet de masquer la colonne actions si non désirée
  hasActions:         { type: Boolean, default: true },
})

defineEmits(['edit', 'delete','validate'])

// ── Filtres ───────────────────────────────────────────────────────────────────

const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  // ✅ FilterMatchMode importé — plus robuste que la string 'contains'
  ...Object.fromEntries(
    props.columns.map(col => [
      col.field,
      { value: null, matchMode: col.matchMode ?? FilterMatchMode.CONTAINS },
    ])
  ),
})

// ── Thème DataTable ───────────────────────────────────────────────────────────
// ✅ Objet statique — pas besoin de computed

const datatableTheme = {
  root: {
    class: 'text-sm',
  },
  header: {
    class: 'bg-gray-50 dark:bg-neutral-800/50 border-b border-gray-100 dark:border-neutral-800',
  },
  thead: {
    class: 'bg-gray-50 dark:bg-neutral-800/50',
  },
  tbody: {
    class: 'divide-y divide-gray-100 dark:divide-neutral-800',
  },
  bodyRow: {
    class: 'hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors duration-150',
  },
  paginator: {
    root: {
      class: 'border-t border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900',
    },
  },
}
</script>
