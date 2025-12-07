<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">Мероприятия</h1>
      <button
        @click="$router.push('/events/create')"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
      >
        <i class="pi pi-plus mr-2"></i>
        Добавить мероприятие
      </button>
    </div>
    
    <div v-if="eventStore.loading" class="text-center py-8">
      Загрузка...
    </div>
    
    <div v-else-if="events.length === 0" class="text-center py-8 text-gray-500">
      Нет мероприятий. Создайте первое мероприятие.
    </div>
    
    <div v-else class="space-y-4">
      <div
        v-for="event in events"
        :key="event.id"
        class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
      >
        <div class="flex justify-between items-start">
          <div class="flex-1">
            <h3 class="text-xl font-semibold text-gray-900">{{ event.title }}</h3>
            <p class="text-gray-600 mt-2">{{ event.description }}</p>
            <div class="flex items-center gap-4 mt-4 text-sm text-gray-500">
              <span><i class="pi pi-calendar mr-1"></i>{{ formatDate(event.start_datetime) }}</span>
              <span><i class="pi pi-ticket mr-1"></i>Продано: {{ event.tickets_sold }}</span>
              <span
                :class="getStatusColor(event.status)"
                class="px-2 py-1 rounded-full text-xs font-medium"
              >
                {{ event.status }}
              </span>
            </div>
          </div>
          
          <div class="space-x-2">
            <button class="text-primary-600 hover:text-primary-700">
              <i class="pi pi-eye"></i>
            </button>
            <button class="text-red-600 hover:text-red-700">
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
import { useEventStore } from '@/stores/event'
import { format } from 'date-fns'

const eventStore = useEventStore()

const events = computed(() => eventStore.events)

onMounted(() => {
  eventStore.fetchEvents()
})

function formatDate(date: string): string {
  return format(new Date(date), 'dd.MM.yyyy HH:mm')
}

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    draft: 'bg-gray-200 text-gray-800',
    published: 'bg-green-200 text-green-800',
    cancelled: 'bg-red-200 text-red-800',
    completed: 'bg-blue-200 text-blue-800'
  }
  return colors[status] || 'bg-gray-200 text-gray-800'
}
</script>

