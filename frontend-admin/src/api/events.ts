import apiClient from './client'
import type { Event, EventCreate, EventUpdate } from '@/types/event'

export const eventsApi = {
  async getAll(venueId?: string): Promise<Event[]> {
    const params = venueId ? { venue_id: venueId } : {}
    const response = await apiClient.get<Event[]>('/events', { params })
    return response.data
  },

  async getById(id: string): Promise<Event> {
    const response = await apiClient.get<Event>(`/events/${id}`)
    return response.data
  },

  async create(data: EventCreate): Promise<Event> {
    const response = await apiClient.post<Event>('/events', data)
    return response.data
  },

  async update(id: string, data: EventUpdate): Promise<Event> {
    const response = await apiClient.put<Event>(`/events/${id}`, data)
    return response.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/events/${id}`)
  },
}

