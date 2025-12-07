import apiClient from './client'

export interface TerminalCreate {
  venue_id: string
  name: string
  terminal_id: string
  api_key: string
  description?: string
  location?: string
  is_active?: boolean
}

export interface TerminalUpdate {
  name?: string
  terminal_id?: string
  api_key?: string
  description?: string
  location?: string
  is_active?: boolean
}

export interface Terminal {
  id: string
  venue_id: string
  name: string
  terminal_id: string
  description: string
  location: string
  is_active: boolean
  created_at: string
}

export const terminalsApi = {
  async getAll(): Promise<Terminal[]> {
    const response = await apiClient.get<Terminal[]>('/terminals/')
    return response.data
  },

  async getByVenue(venueId: string): Promise<Terminal[]> {
    const response = await apiClient.get<Terminal[]>(`/terminals/venue/${venueId}`)
    return response.data
  },

  async create(data: TerminalCreate): Promise<Terminal> {
    const response = await apiClient.post<Terminal>('/terminals/', data)
    return response.data
  },

  async update(id: string, data: TerminalUpdate): Promise<Terminal> {
    const response = await apiClient.put<Terminal>(`/terminals/${id}`, data)
    return response.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/terminals/${id}`)
  },
}

