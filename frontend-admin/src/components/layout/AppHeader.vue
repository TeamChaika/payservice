<template>
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="px-6 py-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-900">HelpChaika Admin</h1>
      
      <div class="flex items-center gap-4">
        <span class="text-sm text-gray-600">{{ user?.email }}</span>
        <button
          @click="handleLogout"
          class="px-4 py-2 text-sm text-red-600 hover:text-red-700"
        >
          Выйти
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const user = computed(() => authStore.user)

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

