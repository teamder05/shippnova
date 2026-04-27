/**
 * TypeScript types generated from the ShipNova Supabase schema.
 * Run `npx supabase gen types typescript` to regenerate after schema changes.
 */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      shipments: {
        Row: {
          id: string
          tracking_number: string
          status: ShipmentStatus
          service_type: string
          sender_name: string
          sender_company: string | null
          sender_city: string
          sender_country: string
          receiver_name: string
          receiver_company: string | null
          receiver_city: string
          receiver_country: string
          receiver_address: string | null
          estimated_delivery: string | null
          created_at: string
          updated_at: string
          created_by: string | null
        }
        Insert: Omit<Database['public']['Tables']['shipments']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['shipments']['Insert']>
      }
      tracking_events: {
        Row: {
          id: string
          shipment_id: string
          status: string
          location: string
          description: string | null
          timestamp: string
          is_completed: boolean
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['tracking_events']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['tracking_events']['Insert']>
      }
    }
  }
}

export type ShipmentStatus = 'Processing' | 'In Transit' | 'Out for Delivery' | 'Delivered'

export type Shipment = Database['public']['Tables']['shipments']['Row']
export type TrackingEvent = Database['public']['Tables']['tracking_events']['Row']

export interface ShipmentWithEvents extends Shipment {
  tracking_events: TrackingEvent[]
}
