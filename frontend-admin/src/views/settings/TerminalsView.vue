<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">СБП Терминалы</h1>
      <button
        @click="showAddTerminal = true"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
      >
        <i class="pi pi-plus mr-2"></i>
        Добавить терминал
      </button>
    </div>

    <!-- Список терминалов по заведениям -->
    <div v-for="venue in venues" :key="venue.id" class="bg-white rounded-lg shadow">
      <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 class="text-lg font-semibold text-gray-900">{{ venue.name }}</h2>
        <p class="text-sm text-gray-600">{{ venue.address }}</p>
      </div>
      
      <div class="p-6">
        <div v-if="getVenueTerminals(venue.id).length === 0" class="text-center py-8 text-gray-500">
          <i class="pi pi-credit-card text-4xl text-gray-300 mb-3"></i>
          <p>Нет терминалов для этого заведения</p>
          <button
            @click="openAddTerminal(venue.id)"
            class="mt-3 text-primary-600 hover:text-primary-700 text-sm"
          >
            + Добавить терминал
          </button>
        </div>
        
        <div v-else class="space-y-3">
          <div
            v-for="terminal in getVenueTerminals(venue.id)"
            :key="terminal.id"
            class="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
          >
            <div class="flex-1">
              <h3 class="font-medium text-gray-900">{{ terminal.name }}</h3>
              <p class="text-sm text-gray-600">ID: {{ terminal.terminal_id }}</p>
              <p class="text-xs text-gray-500 mt-1">{{ terminal.description }}</p>
            </div>
            
            <div class="flex items-center gap-3">
              <span
                :class="terminal.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
                class="px-3 py-1 rounded-full text-xs font-medium"
              >
                {{ terminal.is_active ? 'Активен' : 'Отключён' }}
              </span>
              
              <button
                @click="editTerminal(terminal)"
                class="text-primary-600 hover:text-primary-700"
              >
                <i class="pi pi-pencil"></i>
              </button>
              
              <button
                @click="deleteTerminal(terminal.id)"
                class="text-red-600 hover:text-red-700"
              >
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal: Добавить/Редактировать терминал -->
    <div
      v-if="showAddTerminal || editingTerminal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div class="px-6 py-4 border-b border-gray-200">
          <h2 class="text-2xl font-bold text-gray-900">
            {{ editingTerminal ? 'Редактировать терминал' : 'Добавить СБП терминал' }}
          </h2>
        </div>
        
        <form @submit.prevent="handleSubmitTerminal" class="p-6 space-y-4">
          <!-- Заведение -->
          <div v-if="!editingTerminal">
            <label class="block text-sm font-medium text-gray-700 mb-2">Заведение*</label>
            <select
              v-model="terminalForm.venue_id"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Выберите заведение</option>
              <option v-for="venue in venues" :key="venue.id" :value="venue.id">
                {{ venue.name }}
              </option>
            </select>
          </div>

          <!-- Название терминала -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Название терминала*</label>
            <input
              v-model="terminalForm.name"
              type="text"
              required
              placeholder="Основной терминал"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <!-- ID терминала -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">ID терминала от QR Manager*</label>
            <input
              v-model="terminalForm.terminal_id"
              type="text"
              required
              placeholder="TRM-12345"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
            <p class="text-xs text-gray-500 mt-1">Получите в личном кабинете QR Manager</p>
          </div>

          <!-- API ключ -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">API ключ СБП*</label>
            <div class="relative">
              <input
                v-model="terminalForm.api_key"
                :type="showApiKey ? 'text' : 'password'"
                required
                placeholder="sbp_live_xxxxxxxxxxxxxxxx"
                class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 font-mono text-sm"
              />
              <button
                type="button"
                @click="showApiKey = !showApiKey"
                class="absolute right-2 top-2 text-gray-500 hover:text-gray-700"
              >
                <i :class="showApiKey ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
              </button>
            </div>
            <p class="text-xs text-gray-500 mt-1">
              API ключ будет зашифрован и надёжно сохранён
            </p>
          </div>

          <!-- Описание -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Описание</label>
            <input
              v-model="terminalForm.description"
              type="text"
              placeholder="Терминал в зале"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <!-- Расположение -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Расположение</label>
            <input
              v-model="terminalForm.location"
              type="text"
              placeholder="Основной зал, касса №1"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <!-- Активность -->
          <div class="flex items-center">
            <input
              v-model="terminalForm.is_active"
              type="checkbox"
              id="is_active"
              class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label for="is_active" class="ml-2 block text-sm text-gray-700">
              Терминал активен
            </label>
          </div>

          <!-- Информация -->
          <div class="bg-blue-50 border border-blue-200 rounded-md p-4">
            <div class="flex">
              <span class="text-2xl mr-3">ℹ️</span>
              <div class="text-sm text-blue-700">
                <p class="font-medium mb-1">Где взять API ключ:</p>
                <ol class="list-decimal list-inside space-y-1">
                  <li>Зарегистрируйтесь в QR Manager (sbp.qrmanager.ru)</li>
                  <li>Создайте терминал в личном кабинете</li>
                  <li>Скопируйте ID терминала и API ключ</li>
                  <li>Вставьте их в форму выше</li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Ошибка -->
          <div v-if="terminalError" class="p-3 bg-red-50 border border-red-200 rounded-md">
            <p class="text-sm text-red-600">{{ terminalError }}</p>
          </div>

          <!-- Кнопки -->
          <div class="flex gap-3 pt-4">
            <button
              type="submit"
              :disabled="terminalLoading"
              class="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
            >
              {{ terminalLoading ? 'Сохранение...' : (editingTerminal ? 'Сохранить' : 'Добавить терминал') }}
            </button>
            
            <button
              type="button"
              @click="closeModal"
              class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useVenueStore } from '@/stores/venue'

const venueStore = useVenueStore()

const venues = computed(() => venueStore.venues)

const terminals = ref<any[]>([])
const showAddTerminal = ref(false)
const editingTerminal = ref<any>(null)
const showApiKey = ref(false)
const terminalLoading = ref(false)
const terminalError = ref('')

const terminalForm = ref({
  venue_id: '',
  name: '',
  terminal_id: '',
  api_key: '',
  description: '',
  location: '',
  is_active: true
})

onMounted(async () => {
  await venueStore.fetchVenues()
  
  // Автоматически выбираем первое заведение
  if (venues.value.length > 0) {
    terminalForm.value.venue_id = venues.value[0].id
  }
  
  // Загрузить терминалы
  await loadTerminals()
})

function getVenueTerminals(venueId: string) {
  return terminals.value.filter(t => t.venue_id === venueId)
}

async function loadTerminals() {
  try {
    const { terminalsApi } = await import('@/api/terminals')
    terminals.value = await terminalsApi.getAll()
    console.log('Loaded terminals:', terminals.value)
  } catch (error) {
    console.error('Failed to load terminals', error)
    terminals.value = []
  }
}

function openAddTerminal(venueId: string) {
  terminalForm.value.venue_id = venueId
  showAddTerminal.value = true
}

function editTerminal(terminal: any) {
  editingTerminal.value = terminal
  terminalForm.value = {
    venue_id: terminal.venue_id,
    name: terminal.name,
    terminal_id: terminal.terminal_id,
    api_key: '••••••••••••••••',
    description: terminal.description || '',
    location: terminal.location || '',
    is_active: terminal.is_active
  }
}

function closeModal() {
  showAddTerminal.value = false
  editingTerminal.value = null
  showApiKey.value = false
  terminalError.value = ''
  terminalForm.value = {
    venue_id: venues.value[0]?.id || '',
    name: '',
    terminal_id: '',
    api_key: '',
    description: '',
    location: '',
    is_active: true
  }
}

async function handleSubmitTerminal() {
  terminalLoading.value = true
  terminalError.value = ''
  
  try {
    const { terminalsApi } = await import('@/api/terminals')
    
    console.log('Saving terminal:', terminalForm.value)
    
    if (editingTerminal.value) {
      // Обновление существующего терминала
      const updateData: any = {}
      if (terminalForm.value.name) updateData.name = terminalForm.value.name
      if (terminalForm.value.api_key && terminalForm.value.api_key !== '••••••••••••••••') {
        updateData.api_key = terminalForm.value.api_key
      }
      if (terminalForm.value.description) updateData.description = terminalForm.value.description
      if (terminalForm.value.location) updateData.location = terminalForm.value.location
      updateData.is_active = terminalForm.value.is_active
      
      await terminalsApi.update(editingTerminal.value.id, updateData)
    } else {
      // Создание нового терминала
      await terminalsApi.create(terminalForm.value)
    }
    
    // Перезагружаем список терминалов
    await loadTerminals()
    
    closeModal()
  } catch (err: any) {
    console.error('Error saving terminal:', err)
    terminalError.value = err.response?.data?.detail || 'Ошибка при сохранении терминала'
  } finally {
    terminalLoading.value = false
  }
}

async function deleteTerminal(terminalId: string) {
  if (!confirm('Вы уверены, что хотите удалить этот терминал?')) return
  
  try {
    const { terminalsApi } = await import('@/api/terminals')
    await terminalsApi.delete(terminalId)
    
    // Перезагружаем список
    await loadTerminals()
  } catch (error) {
    console.error('Failed to delete terminal', error)
    alert('Ошибка при удалении терминала')
  }
}
</script>

