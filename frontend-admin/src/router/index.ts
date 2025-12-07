import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/RegisterView.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/components/layout/AppLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/DashboardView.vue')
      },
      {
        path: 'venues',
        name: 'Venues',
        component: () => import('@/views/venues/VenuesListView.vue')
      },
      {
        path: 'venues/create',
        name: 'VenueCreate',
        component: () => import('@/views/venues/VenueCreateView.vue')
      },
      {
        path: 'venues/:id/edit',
        name: 'VenueEdit',
        component: () => import('@/views/venues/VenueEditView.vue')
      },
      {
        path: 'events',
        name: 'Events',
        component: () => import('@/views/events/EventsListView.vue')
      },
      {
        path: 'events/create',
        name: 'EventCreate',
        component: () => import('@/views/events/EventCreateView.vue')
      },
      {
        path: 'deposits',
        name: 'Deposits',
        component: () => import('@/views/deposits/DepositsListView.vue')
      },
      {
        path: 'deposits/create',
        name: 'DepositCreate',
        component: () => import('@/views/deposits/DepositCreateView.vue')
      },
      {
        path: 'balance',
        name: 'Balance',
        component: () => import('@/views/balance/BalanceView.vue')
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/settings/SettingsView.vue')
      },
      {
        path: 'terminals',
        name: 'Terminals',
        component: () => import('@/views/settings/TerminalsView.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    const token = localStorage.getItem('access_token')
    if (token) {
      await authStore.checkAuth()
      if (authStore.isAuthenticated) {
        next()
      } else {
        next('/login')
      }
    } else {
      next('/login')
    }
  } else if (to.path === '/login' && authStore.isAuthenticated) {
    next('/')
  } else {
    next()
  }
})

export default router

