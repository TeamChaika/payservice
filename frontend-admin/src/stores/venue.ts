import { defineStore } from 'pinia'
import { ref } from 'vue'
import { venuesApi } from '@/api/venues'
import type { Venue, VenueCreate, VenueUpdate } from '@/types/venue'

export const useVenueStore = defineStore('venue', () => {
  const venues = ref<Venue[]>([])
  const currentVenue = ref<Venue | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchVenues() {
    loading.value = true
    error.value = null

    try {
      venues.value = await venuesApi.getAll()
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to fetch venues'
    } finally {
      loading.value = false
    }
  }

  async function fetchVenue(id: string) {
    loading.value = true
    error.value = null

    try {
      currentVenue.value = await venuesApi.getById(id)
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to fetch venue'
    } finally {
      loading.value = false
    }
  }

  async function createVenue(data: VenueCreate) {
    loading.value = true
    error.value = null

    try {
      const venue = await venuesApi.create(data)
      venues.value.push(venue)
      return venue
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to create venue'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateVenue(id: string, data: VenueUpdate) {
    loading.value = true
    error.value = null

    try {
      const venue = await venuesApi.update(id, data)
      const index = venues.value.findIndex(v => v.id === id)
      if (index !== -1) {
        venues.value[index] = venue
      }
      return venue
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to update venue'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function deleteVenue(id: string) {
    loading.value = true
    error.value = null

    try {
      await venuesApi.delete(id)
      venues.value = venues.value.filter(v => v.id !== id)
    } catch (e: any) {
      error.value = e.response?.data?.detail || 'Failed to delete venue'
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    venues,
    currentVenue,
    loading,
    error,
    fetchVenues,
    fetchVenue,
    createVenue,
    updateVenue,
    deleteVenue,
  }
})

