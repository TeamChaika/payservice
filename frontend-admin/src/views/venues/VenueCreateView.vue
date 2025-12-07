<template>
  <div class="max-w-2xl">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Создать заведение</h1>
    
    <form @submit.prevent="handleSubmit" class="space-y-6 bg-white p-6 rounded-lg shadow">
      <div>
        <label class="block text-sm font-medium text-gray-700">Название*</label>
        <input
          v-model="formData.name"
          type="text"
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700">Адрес*</label>
        <input
          v-model="formData.address"
          type="text"
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700">Описание</label>
        <textarea
          v-model="formData.description"
          rows="3"
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        ></textarea>
      </div>
      
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Телефон</label>
          <input
            v-model="formData.phone"
            type="tel"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input
            v-model="formData.email"
            type="email"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>
      
      <div v-if="venueStore.error" class="text-red-600 text-sm">
        {{ venueStore.error }}
      </div>
      
      <div class="flex gap-4">
        <button
          type="submit"
          :disabled="venueStore.loading"
          class="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
        >
          {{ venueStore.loading ? 'Создание...' : 'Создать' }}
        </button>
        
        <button
          type="button"
          @click="$router.push('/venues')"
          class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Отмена
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useVenueStore } from '@/stores/venue'

const router = useRouter()
const venueStore = useVenueStore()

const formData = ref({
  name: '',
  address: '',
  description: '',
  phone: '',
  email: ''
})

async function handleSubmit() {
  try {
    await venueStore.createVenue(formData.value)
    router.push('/venues')
  } catch (error) {
    console.error('Failed to create venue', error)
  }
}
</script>

