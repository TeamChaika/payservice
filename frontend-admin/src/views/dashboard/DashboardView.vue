<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/venues')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Заведений</p>
            <p class="text-3xl font-bold text-gray-900">{{ stats.venues }}</p>
          </div>
          <i class="pi pi-building text-4xl text-primary-600"></i>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/events')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Мероприятий</p>
            <p class="text-3xl font-bold text-gray-900">{{ stats.events }}</p>
          </div>
          <i class="pi pi-calendar text-4xl text-green-600"></i>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/deposits')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Депозиты</p>
            <p class="text-3xl font-bold text-gray-900">{{ stats.deposits }}</p>
          </div>
          <i class="pi pi-money-bill text-4xl text-orange-600"></i>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/balance')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Баланс</p>
            <p class="text-3xl font-bold text-gray-900">{{ formatCurrency(stats.balance) }}</p>
          </div>
          <i class="pi pi-wallet text-4xl text-purple-600"></i>
        </div>
      </div>
    </div>
    
    <!-- Предупреждение если нет терминалов -->
    <div v-if="stats.venues > 0" class="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-lg shadow-lg p-6">
      <div class="flex items-start">
        <div class="flex-shrink-0">
          <span class="text-4xl">⚠️</span>
        </div>
        <div class="ml-4 flex-1">
          <h2 class="text-xl font-bold text-red-900 mb-2">
            Настройте СБП терминал для приёма оплат!
          </h2>
          <p class="text-red-700 mb-3">
            Без терминала невозможно создавать мероприятия и принимать депозиты.
          </p>
          <div class="space-y-2 text-sm text-red-800">
            <p>✓ Зарегистрируйтесь в QR Manager</p>
            <p>✓ Получите Terminal ID и API ключ</p>
            <p>✓ Добавьте терминал для каждого заведения</p>
          </div>
          <router-link
            to="/terminals"
            class="inline-block mt-4 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 shadow-md transition"
          >
            → Настроить терминалы СБП
          </router-link>
        </div>
      </div>
    </div>
    
    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-xl font-semibold mb-4">Добро пожаловать в HelpChaika!</h2>
      <p class="text-gray-600 mb-4">
        Начните с создания вашего первого заведения и мероприятия.
      </p>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <router-link
          to="/venues/create"
          class="p-4 border-2 border-primary-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition"
        >
          <div class="text-3xl mb-2">🏢</div>
          <h3 class="font-semibold text-gray-900">1. Создать заведение</h3>
          <p class="text-sm text-gray-600 mt-1">Добавьте ваше кафе или ресторан</p>
        </router-link>
        
        <router-link
          to="/terminals"
          class="p-4 border-2 border-red-200 rounded-lg hover:border-red-400 hover:bg-red-50 transition"
        >
          <div class="text-3xl mb-2">💳</div>
          <h3 class="font-semibold text-gray-900">2. Настроить терминал</h3>
          <p class="text-sm text-gray-600 mt-1">Подключите СБП для оплат</p>
        </router-link>
        
        <router-link
          to="/events/create"
          class="p-4 border-2 border-green-200 rounded-lg hover:border-green-400 hover:bg-green-50 transition"
        >
          <div class="text-3xl mb-2">🎉</div>
          <h3 class="font-semibold text-gray-900">3. Создать мероприятие</h3>
          <p class="text-sm text-gray-600 mt-1">Добавьте события и билеты</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useVenueStore } from '@/stores/venue'
import { useEventStore } from '@/stores/event'

const venueStore = useVenueStore()
const eventStore = useEventStore()

const stats = ref({
  venues: 0,
  events: 0,
  deposits: 0,
  balance: 0
})

onMounted(async () => {
  await venueStore.fetchVenues()
  await eventStore.fetchEvents()
  
  stats.value.venues = venueStore.venues.length
  stats.value.events = eventStore.events.length
  
  // Считаем мероприятия с депозитом
  stats.value.deposits = eventStore.events.filter(e => e.deposit_required).length
})

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(amount / 100)
}
</script>

