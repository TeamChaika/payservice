<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">Заведения</h1>
      <button
        @click="$router.push('/venues/create')"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
      >
        <i class="pi pi-plus mr-2"></i>
        Добавить заведение
      </button>
    </div>
    
    <div v-if="venueStore.loading" class="text-center py-8">
      Загрузка...
    </div>
    
    <div v-else-if="venues.length === 0" class="text-center py-8 text-gray-500">
      Нет заведений. Создайте первое заведение.
    </div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="venue in venues"
        :key="venue.id"
        class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
      >
        <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ venue.name }}</h3>
        <p class="text-gray-600 mb-4">{{ venue.address }}</p>
        
        <div class="flex items-center justify-between">
          <span
            :class="venue.is_active ? 'text-green-600' : 'text-red-600'"
            class="text-sm font-medium"
          >
            {{ venue.is_active ? 'Активно' : 'Неактивно' }}
          </span>
          
          <div class="space-x-2">
            <button
              @click="$router.push(`/venues/${venue.id}/edit`)"
              class="text-primary-600 hover:text-primary-700"
            >
              <i class="pi pi-pencil"></i>
            </button>
            <button
              @click="handleDelete(venue.id)"
              class="text-red-600 hover:text-red-700"
            >
              <i class="pi pi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useVenueStore } from '@/stores/venue'

const venueStore = useVenueStore()

const venues = computed(() => venueStore.venues)

onMounted(() => {
  venueStore.fetchVenues()
})

async function handleDelete(id: string) {
  if (confirm('Вы уверены, что хотите удалить это заведение?')) {
    await venueStore.deleteVenue(id)
  }
}
</script>

