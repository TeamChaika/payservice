export interface Venue {
  id: string
  owner_id: string
  name: string
  description?: string
  address: string
  phone?: string
  email?: string
  website?: string
  latitude?: string
  longitude?: string
  capacity?: number
  logo_url?: string
  cover_image_url?: string
  working_hours?: Record<string, any>
  is_active: boolean
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface VenueCreate {
  name: string
  description?: string
  address: string
  phone?: string
  email?: string
  website?: string
  latitude?: string
  longitude?: string
  capacity?: number
  logo_url?: string
  cover_image_url?: string
  working_hours?: Record<string, any>
}

export interface VenueUpdate extends Partial<VenueCreate> {
  is_active?: boolean
}

