export interface Payment {
  id: string
  payment_type: string
  payment_method: string
  status: string
  amount: number
  commission: number
  total_amount: number
  payer_phone?: string
  payer_email?: string
  payer_name?: string
  qr_url?: string
  qr_id?: string
  description?: string
  created_at: string
  expired_at?: string
  paid_at?: string
}

