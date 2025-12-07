<template>
  <div class="max-w-4xl space-y-6">
    <h1 class="text-3xl font-bold text-gray-900">Настройки</h1>
    
    <!-- Профиль -->
    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-xl font-semibold mb-4">Профиль</h2>
      
      <form @submit.prevent="updateProfile" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            v-model="profileForm.email"
            type="email"
            disabled
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 cursor-not-allowed"
          />
          <p class="text-xs text-gray-500 mt-1">Email нельзя изменить</p>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Имя</label>
          <input
            v-model="profileForm.full_name"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
          <input
            v-model="profileForm.phone"
            type="tel"
            placeholder="+7 999 123-45-67"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div class="pt-2">
          <button
            type="submit"
            :disabled="profileLoading"
            class="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {{ profileLoading ? 'Сохранение...' : 'Сохранить изменения' }}
          </button>
        </div>
        
        <div v-if="profileSuccess" class="p-3 bg-green-50 border border-green-200 rounded-md">
          <p class="text-sm text-green-600">✓ Профиль успешно обновлен</p>
        </div>
      </form>
    </div>
    
    <!-- Безопасность -->
    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-xl font-semibold mb-4">Безопасность</h2>
      
      <!-- Смена пароля -->
      <form @submit.prevent="changePassword" class="space-y-4 mb-6">
        <h3 class="text-lg font-medium text-gray-900">Изменить пароль</h3>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Текущий пароль</label>
          <input
            v-model="passwordForm.current"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Новый пароль</label>
          <input
            v-model="passwordForm.new"
            type="password"
            minlength="8"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
          <p class="text-xs text-gray-500 mt-1">Минимум 8 символов</p>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Подтвердите пароль</label>
          <input
            v-model="passwordForm.confirm"
            type="password"
            minlength="8"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div class="pt-2">
          <button
            type="submit"
            :disabled="passwordLoading || !canChangePassword"
            class="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ passwordLoading ? 'Изменение...' : 'Изменить пароль' }}
          </button>
        </div>
        
        <div v-if="passwordError" class="p-3 bg-red-50 border border-red-200 rounded-md">
          <p class="text-sm text-red-600">{{ passwordError }}</p>
        </div>
        
        <div v-if="passwordSuccess" class="p-3 bg-green-50 border border-green-200 rounded-md">
          <p class="text-sm text-green-600">✓ Пароль успешно изменен</p>
        </div>
      </form>
      
      <!-- 2FA -->
      <div class="border-t pt-6">
        <h3 class="text-lg font-medium text-gray-900 mb-3">Двухфакторная аутентификация (2FA)</h3>
        
        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-md">
          <div>
            <p class="font-medium text-gray-900">
              Статус: 
              <span :class="user?.two_factor_enabled ? 'text-green-600' : 'text-gray-500'">
                {{ user?.two_factor_enabled ? 'Включена' : 'Отключена' }}
              </span>
            </p>
            <p class="text-sm text-gray-600 mt-1">
              Добавьте дополнительный уровень безопасности
            </p>
          </div>
          
          <button
            @click="toggle2FA"
            :disabled="twoFALoading"
            :class="user?.two_factor_enabled ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'"
            class="px-4 py-2 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50"
          >
            {{ twoFALoading ? 'Загрузка...' : (user?.two_factor_enabled ? 'Отключить' : 'Включить') }}
          </button>
        </div>
        
        <!-- QR код для настройки 2FA -->
        <div v-if="qrCode" class="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <p class="text-sm text-blue-900 mb-3">
            Отсканируйте QR-код в приложении Google Authenticator или аналогичном:
          </p>
          <div class="bg-white p-4 inline-block rounded-md">
            <img :src="qrCodeImage" alt="2FA QR Code" class="w-48 h-48" />
          </div>
          <p class="text-xs text-blue-700 mt-2">
            Или введите секретный ключ вручную: <code class="bg-white px-2 py-1 rounded">{{ qrCode }}</code>
          </p>
        </div>
      </div>
    </div>
    
    <!-- Уведомления -->
    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-xl font-semibold mb-4">Уведомления</h2>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-gray-900">Email уведомления</p>
            <p class="text-sm text-gray-600">Получать уведомления о платежах и мероприятиях</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              v-model="notifications.email"
              type="checkbox"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
        
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-gray-900">SMS уведомления</p>
            <p class="text-sm text-gray-600">Получать SMS о важных событиях</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              v-model="notifications.sms"
              type="checkbox"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
        
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-gray-900">Низкий баланс</p>
            <p class="text-sm text-gray-600">Уведомлять о низком балансе</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              v-model="notifications.lowBalance"
              type="checkbox"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
      </div>
      
      <div class="pt-4 mt-4 border-t">
        <button
          @click="saveNotifications"
          :disabled="notificationsLoading"
          class="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
        >
          {{ notificationsLoading ? 'Сохранение...' : 'Сохранить настройки' }}
        </button>
      </div>
    </div>
    
    <!-- Опасная зона -->
    <div class="bg-white p-6 rounded-lg shadow border-2 border-red-200">
      <h2 class="text-xl font-semibold text-red-600 mb-4">Опасная зона</h2>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between p-4 bg-red-50 rounded-md">
          <div>
            <p class="font-medium text-gray-900">Удалить аккаунт</p>
            <p class="text-sm text-gray-600">Навсегда удалить аккаунт и все данные</p>
          </div>
          <button
            @click="confirmDeleteAccount"
            class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Удалить аккаунт
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const user = computed(() => authStore.user)

// Форма профиля
const profileForm = ref({
  email: '',
  full_name: '',
  phone: ''
})
const profileLoading = ref(false)
const profileSuccess = ref(false)

// Форма пароля
const passwordForm = ref({
  current: '',
  new: '',
  confirm: ''
})
const passwordLoading = ref(false)
const passwordSuccess = ref(false)
const passwordError = ref('')

const canChangePassword = computed(() => {
  return passwordForm.value.current && 
         passwordForm.value.new && 
         passwordForm.value.confirm &&
         passwordForm.value.new === passwordForm.value.confirm &&
         passwordForm.value.new.length >= 8
})

// 2FA
const twoFALoading = ref(false)
const qrCode = ref('')
const qrCodeImage = computed(() => {
  if (!qrCode.value) return ''
  // Генерируем QR код (в реальном приложении используйте библиотеку)
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrCode.value)}`
})

// Уведомления
const notifications = ref({
  email: true,
  sms: false,
  lowBalance: true
})
const notificationsLoading = ref(false)

onMounted(() => {
  if (user.value) {
    profileForm.value = {
      email: user.value.email,
      full_name: user.value.full_name || '',
      phone: user.value.phone || ''
    }
  }
})

async function updateProfile() {
  profileLoading.value = true
  profileSuccess.value = false
  
  try {
    // TODO: Реализовать API вызов
    await new Promise(resolve => setTimeout(resolve, 1000))
    profileSuccess.value = true
    
    setTimeout(() => {
      profileSuccess.value = false
    }, 3000)
  } catch (error) {
    console.error('Failed to update profile', error)
  } finally {
    profileLoading.value = false
  }
}

async function changePassword() {
  if (!canChangePassword.value) return
  
  passwordLoading.value = true
  passwordSuccess.value = false
  passwordError.value = ''
  
  try {
    const { authApi } = await import('@/api/auth')
    await authApi.changePassword(passwordForm.value.current, passwordForm.value.new)
    
    passwordSuccess.value = true
    passwordForm.value = { current: '', new: '', confirm: '' }
    
    setTimeout(() => {
      passwordSuccess.value = false
    }, 3000)
  } catch (error: any) {
    passwordError.value = error.response?.data?.detail || 'Ошибка при изменении пароля'
  } finally {
    passwordLoading.value = false
  }
}

async function toggle2FA() {
  twoFALoading.value = true
  
  try {
    if (user.value?.two_factor_enabled) {
      // Отключить 2FA
      // TODO: Реализовать API вызов
      await new Promise(resolve => setTimeout(resolve, 1000))
      qrCode.value = ''
    } else {
      // Включить 2FA - получить QR код
      // TODO: Реализовать API вызов
      await new Promise(resolve => setTimeout(resolve, 1000))
      qrCode.value = 'otpauth://totp/HelpChaika:' + user.value?.email + '?secret=JBSWY3DPEHPK3PXP&issuer=HelpChaika'
    }
    
    await authStore.fetchUser()
  } catch (error) {
    console.error('Failed to toggle 2FA', error)
  } finally {
    twoFALoading.value = false
  }
}

async function saveNotifications() {
  notificationsLoading.value = true
  
  try {
    // TODO: Реализовать API вызов для сохранения настроек уведомлений
    await new Promise(resolve => setTimeout(resolve, 1000))
  } catch (error) {
    console.error('Failed to save notifications', error)
  } finally {
    notificationsLoading.value = false
  }
}

function confirmDeleteAccount() {
  if (confirm('Вы уверены, что хотите удалить аккаунт? Это действие нельзя отменить!')) {
    if (confirm('Последнее предупреждение! Все ваши данные будут безвозвратно удалены. Продолжить?')) {
      deleteAccount()
    }
  }
}

async function deleteAccount() {
  try {
    // TODO: Реализовать API вызов для удаления аккаунта
    await new Promise(resolve => setTimeout(resolve, 1000))
    authStore.logout()
    router.push('/login')
  } catch (error) {
    console.error('Failed to delete account', error)
  }
}
</script>

