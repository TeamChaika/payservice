export interface Event {
  id: string
  venue_id: string
  title: string
  description?: string
  event_type: string
  status: string
  start_datetime: string
  end_datetime?: string
  deposit_required: boolean
  deposit_amount?: number
  tickets_enabled: boolean
  max_tickets?: number
  tickets_sold: number
  cover_image_url?: string
  gallery_images?: string[]
  tags?: string[]
  age_restriction?: number
  dress_code?: string
  created_at: string
  updated_at: string
}

export interface EventCreate {
  venue_id: string
  title: string
  description?: string
  event_type?: string
  start_datetime: string
  end_datetime?: string
  deposit_required?: boolean
  deposit_amount?: number
  tickets_enabled?: boolean
  max_tickets?: number
  cover_image_url?: string
  gallery_images?: string[]
  tags?: string[]
  age_restriction?: number
  dress_code?: string
}

export interface EventUpdate extends Partial<EventCreate> {
  status?: string
}

