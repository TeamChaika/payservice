import apiClient from './client'

export interface DepositCreate {
  venue_id: string
  event_id?: string
  amount: number
  payer_phone: string
  payer_email?: string
  payer_name: string
  description?: string
  reservation_date?: string
  reservation_time?: string
  guests_count?: number
}

export interface DepositResponse {
  id: string
  payment_type: string
  payment_method: string
  status: string
  amount: number
  commission: number
  total_amount: number
  payer_phone: string
  payer_email?: string
  payer_name: string
  qr_url?: string
  qr_id?: string
  description?: string
  created_at: string
  expired_at?: string
  paid_at?: string
  deposit_url?: string
}

export const depositsApi = {
  async create(data: DepositCreate): Promise<DepositResponse> {
    const response = await apiClient.post<DepositResponse>('/deposits/', data)
    return response.data
  },

  async getPublic(depositId: string): Promise<any> {
    const response = await apiClient.get(`/deposits/${depositId}/public`)
    return response.data
  },
}

