<template>
  <aside class="w-64 bg-white border-r border-gray-200 min-h-screen">
    <nav class="p-4 space-y-2">
      <router-link
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
        active-class="bg-primary-50 text-primary-600"
      >
        <i :class="item.icon"></i>
        <span>{{ item.label }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup lang="ts">
const menuItems = [
  { path: '/', label: 'Dashboard', icon: 'pi pi-home' },
  { path: '/venues', label: 'Заведения', icon: 'pi pi-building' },
  { path: '/events', label: 'Мероприятия', icon: 'pi pi-calendar' },
  { path: '/deposits', label: 'Депозиты', icon: 'pi pi-money-bill' },
  { path: '/terminals', label: 'СБП Терминалы', icon: 'pi pi-credit-card' },
  { path: '/balance', label: 'Баланс', icon: 'pi pi-wallet' },
  { path: '/settings', label: 'Настройки', icon: 'pi pi-cog' },
]
</script>

