<template>
  <div class="max-w-3xl">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Создать мероприятие</h1>
    
    <!-- Предупреждение о необходимости терминала -->
    <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
      <div class="flex">
        <div class="flex-shrink-0">
          <span class="text-2xl">⚠️</span>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-yellow-800">
            Важно: СБП терминал обязателен
          </h3>
          <div class="mt-2 text-sm text-yellow-700">
            <p>Для создания мероприятия у заведения должен быть подключен активный СБП терминал.</p>
            <p class="mt-1">
              Настройте терминал в разделе 
              <router-link to="/terminals" class="font-medium underline hover:text-yellow-900">
                СБП Терминалы
              </router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
    
    <form @submit.prevent="handleSubmit" class="space-y-6 bg-white p-6 rounded-lg shadow">
      <!-- Выбор заведения -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Заведение*</label>
        <select
          v-model="formData.venue_id"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Выберите заведение</option>
          <option v-for="venue in venues" :key="venue.id" :value="venue.id">
            {{ venue.name }}
          </option>
        </select>
      </div>

      <!-- Название -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Название мероприятия*</label>
        <input
          v-model="formData.title"
          type="text"
          required
          placeholder="Например: Концерт живой музыки"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      <!-- Описание -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Описание</label>
        <textarea
          v-model="formData.description"
          rows="4"
          placeholder="Расскажите о мероприятии..."
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        ></textarea>
      </div>

      <!-- Тип мероприятия -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Тип мероприятия</label>
        <select
          v-model="formData.event_type"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="concert">Концерт</option>
          <option value="party">Вечеринка</option>
          <option value="workshop">Мастер-класс</option>
          <option value="conference">Конференция</option>
          <option value="dining">Ужин</option>
          <option value="other">Другое</option>
        </select>
      </div>

      <!-- Даты -->
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Дата и время начала*</label>
          <input
            v-model="formData.start_datetime"
            type="datetime-local"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Дата и время окончания</label>
          <input
            v-model="formData.end_datetime"
            type="datetime-local"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      <!-- Депозит -->
      <div class="border-t pt-4">
        <div class="flex items-center mb-3">
          <input
            v-model="formData.deposit_required"
            type="checkbox"
            id="deposit"
            class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          />
          <label for="deposit" class="ml-2 block text-sm font-medium text-gray-700">
            Требуется депозит
          </label>
        </div>
        
        <div v-if="formData.deposit_required">
          <label class="block text-sm font-medium text-gray-700 mb-2">Сумма депозита (руб)*</label>
          <input
            v-model.number="depositAmount"
            type="number"
            min="0"
            step="0.01"
            placeholder="1000"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
          <p class="text-sm text-gray-500 mt-1">Сумма депозита в рублях</p>
        </div>
      </div>

      <!-- Билеты -->
      <div class="border-t pt-4">
        <div class="flex items-center mb-3">
          <input
            v-model="formData.tickets_enabled"
            type="checkbox"
            id="tickets"
            class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          />
          <label for="tickets" class="ml-2 block text-sm font-medium text-gray-700">
            Продажа билетов
          </label>
        </div>
        
        <div v-if="formData.tickets_enabled">
          <label class="block text-sm font-medium text-gray-700 mb-2">Максимум билетов</label>
          <input
            v-model.number="formData.max_tickets"
            type="number"
            min="1"
            placeholder="100"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      <!-- Дополнительные параметры -->
      <div class="grid grid-cols-2 gap-4 border-t pt-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Возрастное ограничение</label>
          <select
            v-model.number="formData.age_restriction"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option :value="null">Без ограничений</option>
            <option :value="6">6+</option>
            <option :value="12">12+</option>
            <option :value="16">16+</option>
            <option :value="18">18+</option>
          </select>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Дресс-код</label>
          <input
            v-model="formData.dress_code"
            type="text"
            placeholder="Smart casual"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      <!-- Теги -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Теги (через запятую)</label>
        <input
          v-model="tagsInput"
          type="text"
          placeholder="музыка, живое выступление, джаз"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        />
        <p class="text-sm text-gray-500 mt-1">Введите теги через запятую</p>
      </div>

      <!-- Ошибка -->
      <div v-if="eventStore.error" class="p-4 bg-red-50 border border-red-200 rounded-md">
        <p class="text-sm text-red-600">{{ eventStore.error }}</p>
      </div>

      <!-- Кнопки -->
      <div class="flex gap-4 pt-4">
        <button
          type="submit"
          :disabled="eventStore.loading || !formData.venue_id"
          class="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ eventStore.loading ? 'Создание...' : 'Создать мероприятие' }}
        </button>
        
        <button
          type="button"
          @click="$router.push('/events')"
          class="px-6 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          Отмена
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEventStore } from '@/stores/event'
import { useVenueStore } from '@/stores/venue'

const router = useRouter()
const eventStore = useEventStore()
const venueStore = useVenueStore()

const formData = ref({
  venue_id: '',
  title: '',
  description: '',
  event_type: 'other',
  start_datetime: '',
  end_datetime: '',
  deposit_required: false,
  deposit_amount: null as number | null,
  tickets_enabled: false,
  max_tickets: null as number | null,
  age_restriction: null as number | null,
  dress_code: ''
})

const depositAmount = ref<number>(0)
const tagsInput = ref('')

const venues = computed(() => venueStore.venues)

const hasTerminalWarning = ref(false)
const noTerminalMessage = ref('')

onMounted(async () => {
  await venueStore.fetchVenues()
  
  // Проверяем, есть ли у пользователя хотя бы одно заведение с терминалом
  if (venues.value.length === 0) {
    hasTerminalWarning.value = true
    noTerminalMessage.value = 'Сначала создайте заведение'
  }
  
  // Автоматически выбираем первое заведение, если есть
  if (venues.value.length > 0) {
    formData.value.venue_id = venues.value[0].id
  }
  
  // Устанавливаем дату начала на завтра
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(19, 0, 0, 0)
  formData.value.start_datetime = tomorrow.toISOString().slice(0, 16)
})

async function handleSubmit() {
  try {
    // Конвертируем депозит в копейки
    if (formData.value.deposit_required && depositAmount.value) {
      formData.value.deposit_amount = Math.round(depositAmount.value * 100)
    }
    
    // Обрабатываем теги
    const tags = tagsInput.value 
      ? tagsInput.value.split(',').map(tag => tag.trim()).filter(tag => tag)
      : []
    
    const eventData = {
      ...formData.value,
      tags: tags.length > 0 ? tags : undefined
    }
    
    await eventStore.createEvent(eventData)
    router.push('/events')
  } catch (error: any) {
    console.error('Failed to create event', error)
    
    // Показываем специальное сообщение если нет терминала
    if (error.response?.data?.detail?.includes('терминала')) {
      alert('❌ ' + error.response.data.detail + '\n\nПерейдите в раздел "СБП Терминалы" для настройки.')
    }
  }
}
</script>

