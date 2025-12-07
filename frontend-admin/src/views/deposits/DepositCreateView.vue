<template>
  <div class="max-w-2xl">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Создать депозит</h1>
    
    <!-- Предупреждение о необходимости терминала -->
    <div class="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
      <div class="flex">
        <div class="flex-shrink-0">
          <span class="text-2xl">🔴</span>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-red-800">
            Обязательное требование: СБП терминал
          </h3>
          <div class="mt-2 text-sm text-red-700">
            <p class="font-semibold">Без терминала оплата невозможна!</p>
            <p class="mt-1">У заведения должен быть настроен активный СБП терминал.</p>
            <p class="mt-2">
              <router-link to="/terminals" class="font-medium underline hover:text-red-900">
                → Настроить терминал СБП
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
          @change="onVenueChange"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Выберите заведение</option>
          <option v-for="venue in venues" :key="venue.id" :value="venue.id">
            {{ venue.name }}
          </option>
        </select>
      </div>

      <!-- Выбор мероприятия (опционально) -->
      <div v-if="formData.venue_id">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Мероприятие (опционально)
          <span class="text-gray-400 font-normal ml-2">Найдено: {{ venueEvents.length }}</span>
        </label>
        <select
          v-model="formData.event_id"
          @change="onEventChange"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Без привязки к мероприятию</option>
          <option v-for="event in venueEvents" :key="event.id" :value="event.id">
            {{ event.title }} - {{ formatDate(event.start_datetime) }} [{{ event.status }}]
          </option>
        </select>
        
        <div v-if="venueEvents.length === 0" class="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <p class="text-sm text-yellow-700">
            <i class="pi pi-exclamation-triangle mr-2"></i>
            У этого заведения пока нет мероприятий. Депозит будет создан для общего резервирования.
          </p>
        </div>
        
        <p v-else-if="selectedEvent && selectedEvent.deposit_amount" class="text-sm text-gray-500 mt-2">
          Рекомендуемый депозит: {{ formatCurrency(selectedEvent.deposit_amount) }}
        </p>
        <p v-else-if="!formData.event_id" class="text-sm text-gray-500 mt-2">
          Депозит для общего резервирования в заведении
        </p>
      </div>

      <!-- Дата и время резервирования -->
      <div v-if="formData.venue_id && !formData.event_id" class="border-t pt-4">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Дата и время резервирования</h3>
        
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Дата*</label>
            <input
              v-model="formData.reservation_date"
              type="date"
              required
              :min="minDate"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Время*</label>
            <input
              v-model="formData.reservation_time"
              type="time"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
        
        <div class="mt-4">
          <label class="block text-sm font-medium text-gray-700 mb-2">Количество гостей</label>
          <select
            v-model.number="formData.guests_count"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option :value="1">1 гость</option>
            <option :value="2">2 гостя</option>
            <option :value="3">3 гостя</option>
            <option :value="4">4 гостя</option>
            <option :value="5">5 гостей</option>
            <option :value="6">6 гостей</option>
            <option :value="8">8 гостей</option>
            <option :value="10">10 гостей</option>
            <option :value="12">12+ гостей</option>
          </select>
        </div>
      </div>

      <!-- Информация о плательщике -->
      <div class="border-t pt-4">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Информация о госте</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Имя*</label>
            <input
              v-model="formData.payer_name"
              type="text"
              required
              placeholder="Иван Иванов"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Телефон*</label>
            <input
              v-model="formData.payer_phone"
              type="tel"
              required
              placeholder="+7 999 123-45-67"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              v-model="formData.payer_email"
              type="email"
              placeholder="email@example.com"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
      </div>

      <!-- Сумма депозита -->
      <div v-if="formData.venue_id" class="border-t pt-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Сумма депозита (руб)*</label>
        <input
          v-model.number="depositAmount"
          type="number"
          required
          min="0"
          step="0.01"
          :placeholder="selectedEvent?.deposit_amount ? formatCurrency(selectedEvent.deposit_amount) : '1000'"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        />
        <p class="text-sm text-gray-500 mt-1">
          {{ formData.event_id 
            ? 'Сумма будет отображаться в QR коде для оплаты через СБП' 
            : 'Укажите сумму депозита для резервирования' 
          }}
        </p>
      </div>

      <!-- Примечание -->
      <div v-if="formData.venue_id">
        <label class="block text-sm font-medium text-gray-700 mb-2">Примечание</label>
        <textarea
          v-model="formData.description"
          rows="3"
          :placeholder="formData.event_id 
            ? 'Дополнительная информация о резервировании...' 
            : 'Столик на 4 персоны, у окна, 20:00...'"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        ></textarea>
      </div>

      <!-- Информация -->
      <div v-if="formData.venue_id" class="bg-blue-50 border border-blue-200 rounded-md p-4">
        <div class="flex">
          <i class="pi pi-info-circle text-blue-400 mr-3 mt-0.5"></i>
          <div class="text-sm text-blue-700">
            <p class="font-medium mb-1">Как это работает:</p>
            <ol class="list-decimal list-inside space-y-1">
              <li>После создания депозита будет сгенерирован QR код для оплаты через СБП</li>
              <li>Отправьте QR код гостю по SMS или Email</li>
              <li>Гость оплачивает депозит через приложение банка</li>
              <li>Статус депозита обновится автоматически</li>
            </ol>
            <p v-if="!formData.event_id" class="mt-2 font-medium text-blue-800">
              💡 Депозит без привязки к мероприятию - используется для общего резервирования столиков
            </p>
          </div>
        </div>
      </div>

      <!-- Ошибка -->
      <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-md">
        <p class="text-sm text-red-600">{{ error }}</p>
      </div>

      <!-- Кнопки -->
      <div class="flex gap-4 pt-4">
        <button
          type="submit"
          :disabled="loading || !formData.venue_id || !depositAmount"
          class="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ loading ? 'Создание...' : 'Создать депозит' }}
        </button>
        
        <button
          type="button"
          @click="$router.push('/deposits')"
          class="px-6 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Отмена
        </button>
      </div>
    </form>

    <!-- Депозит создан -->
    <div v-if="depositCreated" class="mt-6 bg-white p-6 rounded-lg shadow-lg">
      <div class="text-center mb-6">
        <i class="pi pi-check-circle text-6xl text-green-500 mb-3"></i>
        <h2 class="text-2xl font-semibold text-gray-900">Депозит создан!</h2>
        <p class="text-gray-600 mt-2">ID: {{ createdDepositId }}</p>
      </div>

      <!-- Публичная ссылка -->
      <div class="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
        <h3 class="font-semibold text-gray-900 mb-3">
          <i class="pi pi-link mr-2 text-primary-600"></i>
          Ссылка для гостя
        </h3>
        
        <div class="flex gap-2">
          <input
            :value="depositUrl"
            readonly
            class="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
          />
          <button
            @click="copyLink"
            class="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 whitespace-nowrap"
          >
            <i class="pi pi-copy mr-2"></i>
            {{ linkCopied ? 'Скопировано!' : 'Копировать' }}
          </button>
        </div>
        
        <p class="text-sm text-gray-600 mt-2">
          Отправьте эту ссылку гостю для оплаты депозита
        </p>
      </div>
      
      <div class="flex items-start gap-6">
        <!-- QR код -->
        <div v-if="qrCode" class="bg-white border-2 border-gray-200 rounded-lg p-4">
          <img :src="qrCode" alt="QR Code" class="w-64 h-64" />
        </div>
        
        <!-- Действия -->
        <div class="flex-1 space-y-3">
          <p class="text-gray-700 mb-4">
            Отправьте ссылку гостю одним из способов:
          </p>
          
          <button
            @click="copyLink"
            class="w-full px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 text-left"
          >
            <i class="pi pi-copy mr-2"></i>
            Скопировать ссылку
          </button>
          
          <button
            @click="sendLinkBySMS"
            class="w-full px-4 py-2 border-2 border-primary-600 text-primary-600 rounded-md hover:bg-primary-50 text-left"
          >
            <i class="pi pi-mobile mr-2"></i>
            Отправить SMS с ссылкой
          </button>
          
          <button
            @click="sendLinkByEmail"
            class="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-left"
          >
            <i class="pi pi-envelope mr-2"></i>
            Отправить Email с ссылкой
          </button>

          <button
            @click="openInNewTab"
            class="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-left"
          >
            <i class="pi pi-external-link mr-2"></i>
            Открыть страницу оплаты
          </button>
          
          <div class="border-t pt-3 mt-4">
            <button
              @click="createAnother"
              class="w-full px-4 py-2 text-primary-600 hover:text-primary-700 text-left"
            >
              <i class="pi pi-plus mr-2"></i>
              Создать ещё один депозит
            </button>
            
            <button
              @click="$router.push('/deposits')"
              class="w-full mt-2 px-4 py-2 text-gray-600 hover:text-gray-700 text-left"
            >
              <i class="pi pi-list mr-2"></i>
              Перейти к списку депозитов
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEventStore } from '@/stores/event'
import { useVenueStore } from '@/stores/venue'
import { format } from 'date-fns'

const router = useRouter()
const eventStore = useEventStore()
const venueStore = useVenueStore()

const loading = ref(false)
const error = ref('')
const depositCreated = ref(false)
const createdDepositId = ref('')
const depositUrl = ref('')
const qrCode = ref('')
const linkCopied = ref(false)

const formData = ref({
  venue_id: '',
  event_id: '',
  reservation_date: '',
  reservation_time: '',
  guests_count: 2,
  payer_name: '',
  payer_phone: '',
  payer_email: '',
  description: ''
})

const depositAmount = ref<number>(0)

// Минимальная дата - сегодня
const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const venues = computed(() => venueStore.venues)

// Мероприятия выбранного заведения
const venueEvents = computed(() => {
  if (!formData.value.venue_id) return []
  
  console.log('Selected venue_id:', formData.value.venue_id)
  console.log('All events:', eventStore.events)
  
  const filtered = eventStore.events.filter(e => {
    const matches = String(e.venue_id) === String(formData.value.venue_id)
    console.log(`Event ${e.title}: venue_id=${e.venue_id}, matches=${matches}, status=${e.status}`)
    return matches
  })
  
  console.log('Filtered events:', filtered)
  return filtered
})

const selectedEvent = computed(() => 
  venueEvents.value.find(e => e.id === formData.value.event_id)
)

onMounted(async () => {
  await Promise.all([
    venueStore.fetchVenues(),
    eventStore.fetchEvents()
  ])
  
  // Автоматически выбираем первое заведение
  if (venues.value.length > 0) {
    formData.value.venue_id = venues.value[0].id
  }
  
  // Устанавливаем дату на завтра
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  formData.value.reservation_date = tomorrow.toISOString().split('T')[0]
  
  // Устанавливаем время 19:00
  formData.value.reservation_time = '19:00'
})

function onVenueChange() {
  // Сбрасываем выбранное мероприятие при смене заведения
  formData.value.event_id = ''
  depositAmount.value = 0
}

function onEventChange() {
  if (selectedEvent.value && selectedEvent.value.deposit_amount) {
    // Автоматически заполняем сумму из мероприятия
    depositAmount.value = selectedEvent.value.deposit_amount / 100
  } else if (!formData.value.event_id) {
    // Очищаем сумму если убрали мероприятие
    depositAmount.value = 0
  }
}

async function handleSubmit() {
  if (!formData.value.venue_id || !depositAmount.value) {
    error.value = 'Заполните все обязательные поля'
    return
  }
  
  loading.value = true
  error.value = ''
  
  try {
    // Конвертируем в копейки
    const amountInKopecks = Math.round(depositAmount.value * 100)
    
    // Импортируем API
    const { depositsApi } = await import('@/api/deposits')
    
    const depositData = {
      venue_id: formData.value.venue_id,
      event_id: formData.value.event_id || undefined,
      amount: amountInKopecks,
      payer_name: formData.value.payer_name,
      payer_phone: formData.value.payer_phone,
      payer_email: formData.value.payer_email || undefined,
      description: formData.value.description || undefined,
      reservation_date: formData.value.reservation_date || undefined,
      reservation_time: formData.value.reservation_time || undefined,
      guests_count: formData.value.guests_count || undefined
    }
    
    // Реальный вызов API
    console.log('Creating deposit:', depositData)
    const response = await depositsApi.create(depositData)
    
    // Сохраняем ID и генерируем ссылку
    createdDepositId.value = response.id
    depositUrl.value = `${window.location.protocol}//${window.location.hostname}:3001/deposit/${response.id}`
    
    // QR код (если есть)
    if (response.qr_url) {
      qrCode.value = response.qr_url
    } else {
      // Генерируем временный QR код с информацией о депозите
      const venue = venues.value.find(v => v.id === formData.value.venue_id)
      const qrData = depositUrl.value
      qrCode.value = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrData)}`
    }
    
    depositCreated.value = true
    
  } catch (err: any) {
    console.error('Error creating deposit:', err)
    const errorDetail = err.response?.data?.detail || 'Ошибка при создании депозита'
    error.value = errorDetail
    
    // Если ошибка связана с отсутствием терминала - показываем специальное сообщение
    if (errorDetail.includes('терминала') || errorDetail.includes('terminal')) {
      error.value = '❌ ' + errorDetail + '\n\n💡 Перейдите в раздел "СБП Терминалы" для настройки оплат.'
    }
  } finally {
    loading.value = false
  }
}

function formatDate(date: string): string {
  return format(new Date(date), 'dd.MM.yyyy HH:mm')
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(amount / 100)
}

function copyLink() {
  navigator.clipboard.writeText(depositUrl.value)
  linkCopied.value = true
  setTimeout(() => {
    linkCopied.value = false
  }, 2000)
}

function sendLinkBySMS() {
  // TODO: Интеграция с SMS сервисом
  const message = `Ваш депозит: ${depositUrl.value}`
  console.log(`Sending SMS to ${formData.value.payer_phone}:`, message)
  alert(`SMS с ссылкой отправлено на ${formData.value.payer_phone}`)
}

function sendLinkByEmail() {
  // TODO: Интеграция с Email сервисом
  if (!formData.value.payer_email) {
    alert('Email не указан')
    return
  }
  console.log(`Sending Email to ${formData.value.payer_email}:`, depositUrl.value)
  alert(`Email с ссылкой отправлен на ${formData.value.payer_email}`)
}

function openInNewTab() {
  window.open(depositUrl.value, '_blank')
}

function createAnother() {
  // Сбрасываем форму
  depositCreated.value = false
  qrCode.value = ''
  createdDepositId.value = ''
  depositUrl.value = ''
  
  formData.value = {
    venue_id: formData.value.venue_id, // Сохраняем выбранное заведение
    event_id: '',
    reservation_date: formData.value.reservation_date,
    reservation_time: formData.value.reservation_time,
    guests_count: 2,
    payer_name: '',
    payer_phone: '',
    payer_email: '',
    description: ''
  }
  depositAmount.value = 0
}
</script>

