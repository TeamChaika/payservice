import apiClient from './client'
import type { Venue, VenueCreate, VenueUpdate } from '@/types/venue'

export const venuesApi = {
  async getAll(): Promise<Venue[]> {
    const response = await apiClient.get<Venue[]>('/venues')
    return response.data
  },

  async getById(id: string): Promise<Venue> {
    const response = await apiClient.get<Venue>(`/venues/${id}`)
    return response.data
  },

  async create(data: VenueCreate): Promise<Venue> {
    const response = await apiClient.post<Venue>('/venues', data)
    return response.data
  },

  async update(id: string, data: VenueUpdate): Promise<Venue> {
    const response = await apiClient.put<Venue>(`/venues/${id}`, data)
    return response.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/venues/${id}`)
  },
}

