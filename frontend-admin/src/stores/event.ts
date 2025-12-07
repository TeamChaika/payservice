import { defineStore } from 'pinia'
import { ref } from 'vue'
import { eventsApi } from '@/api/events'
import type { Event, EventCreate, EventUpdate } from '@/types/event'

export const useEventStore = defineStore('event', () => {
  const events = ref<Event[]>([])
  const currentEvent = ref<Event | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchEvents(venueId?: string) {
    loading.value = true
    error.value = null

    try {
      events.value = await eventsApi.getAll(venueId)
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to fetch events'
    } finally {
      loading.value = false
    }
  }

  async function fetchEvent(id: string) {
    loading.value = true
    error.value = null

    try {
      currentEvent.value = await eventsApi.getById(id)
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to fetch event'
    } finally {
      loading.value = false
    }
  }

  async function createEvent(data: EventCreate) {
    loading.value = true
    error.value = null

    try {
      const event = await eventsApi.create(data)
      events.value.push(event)
      return event
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to create event'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateEvent(id: string, data: EventUpdate) {
    loading.value = true
    error.value = null

    try {
      const event = await eventsApi.update(id, data)
      const index = events.value.findIndex(e => e.id === id)
      if (index !== -1) {
        events.value[index] = event
      }
      return event
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to update event'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function deleteEvent(id: string) {
    loading.value = true
    error.value = null

    try {
      await eventsApi.delete(id)
      events.value = events.value.filter(e => e.id !== id)
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to delete event'
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    events,
    currentEvent,
    loading,
    error,
    fetchEvents,
    fetchEvent,
    createEvent,
    updateEvent,
    deleteEvent,
  }
})

