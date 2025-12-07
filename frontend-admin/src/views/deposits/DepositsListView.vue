<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">Депозиты</h1>
      <button
        @click="$router.push('/deposits/create')"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
      >
        <i class="pi pi-plus mr-2"></i>
        Создать депозит
      </button>
    </div>
    
    <div v-if="loading" class="text-center py-8">
      Загрузка...
    </div>
    
    <div v-else-if="deposits.length === 0" class="text-center py-8 text-gray-500">
      <i class="pi pi-wallet text-6xl text-gray-300 mb-4"></i>
      <p class="text-lg">Нет депозитов</p>
      <p class="text-sm">Создайте первый депозит для резервирования</p>
    </div>
    
    <div v-else class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Дата
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Мероприятие
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Плательщик
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Сумма
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Статус
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Действия
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="deposit in deposits" :key="deposit.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatDate(deposit.created_at) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ deposit.event_name || 'N/A' }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ deposit.payer_name || deposit.payer_phone }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ formatCurrency(deposit.amount) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                :class="getStatusClass(deposit.status)"
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
              >
                {{ getStatusText(deposit.status) }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              <button class="text-primary-600 hover:text-primary-900 mr-3">
                Детали
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { format } from 'date-fns'

const loading = ref(false)
const deposits = ref<any[]>([])

onMounted(async () => {
  loading.value = true
  try {
    // TODO: Загрузить депозиты через API
    await new Promise(resolve => setTimeout(resolve, 500))
    deposits.value = []
  } finally {
    loading.value = false
  }
})

function formatDate(date: string): string {
  return format(new Date(date), 'dd.MM.yyyy HH:mm')
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(amount / 100)
}

function getStatusClass(status: string): string {
  const classes: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

function getStatusText(status: string): string {
  const texts: Record<string, string> = {
    pending: 'Ожидание',
    processing: 'Обработка',
    completed: 'Оплачен',
    failed: 'Ошибка',
    refunded: 'Возврат',
    cancelled: 'Отменен'
  }
  return texts[status] || status
}
</script>

