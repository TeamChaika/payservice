<template>
  <div class="max-w-2xl">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Редактировать заведение</h1>
    
    <div v-if="venueStore.loading" class="text-center py-8">
      Загрузка...
    </div>
    
    <form v-else-if="formData" @submit.prevent="handleSubmit" class="space-y-6 bg-white p-6 rounded-lg shadow">
      <div>
        <label class="block text-sm font-medium text-gray-700">Название*</label>
        <input
          v-model="formData.name"
          type="text"
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700">Адрес*</label>
        <input
          v-model="formData.address"
          type="text"
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>
      
      <div class="flex gap-4">
        <button
          type="submit"
          :disabled="venueStore.loading"
          class="flex-1 py-2 px-4 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
        >
          {{ venueStore.loading ? 'Сохранение...' : 'Сохранить' }}
        </button>
        
        <button
          type="button"
          @click="$router.push('/venues')"
          class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          Отмена
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVenueStore } from '@/stores/venue'

const route = useRoute()
const router = useRouter()
const venueStore = useVenueStore()

const formData = ref<any>(null)

onMounted(async () => {
  const id = route.params.id as string
  await venueStore.fetchVenue(id)
  if (venueStore.currentVenue) {
    formData.value = { ...venueStore.currentVenue }
  }
})

async function handleSubmit() {
  try {
    const id = route.params.id as string
    await venueStore.updateVenue(id, formData.value)
    router.push('/venues')
  } catch (error) {
    console.error('Failed to update venue', error)
  }
}
</script>

