import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/database.types'
import { generateTrackingNumber } from '@/lib/utils'

/**
 * POST /api/create-shipment
 *
 * Protected endpoint — requires API_SECRET_KEY in Authorization header.
 * Called by the admin app (app.shippnova.com).
 *
 * Body: ShipmentPayload (see below)
 */

interface TrackingEventInput {
  status: string
  location: string
  description?: string
  timestamp: string
  is_completed: boolean
}

interface ShipmentPayload {
  status: 'Processing' | 'In Transit' | 'Out for Delivery' | 'Delivered'
  service_type: string
  sender_name: string
  sender_company?: string
  sender_city: string
  sender_country: string
  receiver_name: string
  receiver_company?: string
  receiver_city: string
  receiver_country: string
  receiver_address?: string
  estimated_delivery?: string
  tracking_events?: TrackingEventInput[]
}

function verifyApiKey(request: NextRequest): boolean {
  const auth = request.headers.get('Authorization')
  const apiKey = process.env.API_SECRET_KEY
  if (!apiKey) {
    console.error('API_SECRET_KEY is not set in environment variables')
    return false
  }
  return auth === `Bearer ${apiKey}`
}

export async function POST(request: NextRequest) {
  if (!verifyApiKey(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: ShipmentPayload
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  // Basic validation
  const required = ['status', 'sender_name', 'sender_city', 'sender_country', 'receiver_name', 'receiver_city', 'receiver_country']
  for (const field of required) {
    if (!body[field as keyof ShipmentPayload]) {
      return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
    }
  }

  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // Generate unique tracking number (retry up to 5 times for collision avoidance)
  let trackingNumber = ''
  for (let i = 0; i < 5; i++) {
    const candidate = generateTrackingNumber()
    const { data: existing } = await supabase
      .from('shipments')
      .select('id')
      .eq('tracking_number', candidate)
      .single()
    if (!existing) { trackingNumber = candidate; break }
  }

  if (!trackingNumber) {
    return NextResponse.json({ error: 'Could not generate unique tracking number' }, { status: 500 })
  }

  // Insert shipment
  const { data: shipment, error: shipmentError } = await supabase
    .from('shipments')
    .insert({
      tracking_number: trackingNumber,
      status: body.status,
      service_type: body.service_type || 'Standard',
      sender_name: body.sender_name,
      sender_company: body.sender_company || null,
      sender_city: body.sender_city,
      sender_country: body.sender_country,
      receiver_name: body.receiver_name,
      receiver_company: body.receiver_company || null,
      receiver_city: body.receiver_city,
      receiver_country: body.receiver_country,
      receiver_address: body.receiver_address || null,
      estimated_delivery: body.estimated_delivery || null,
    })
    .select()
    .single()

  if (shipmentError || !shipment) {
    console.error('Shipment insert error:', shipmentError)
    return NextResponse.json({ error: 'Failed to create shipment' }, { status: 500 })
  }

  // Insert tracking events if provided
  if (body.tracking_events && body.tracking_events.length > 0) {
    const events = body.tracking_events.map((e) => ({
      shipment_id: shipment.id,
      status: e.status,
      location: e.location,
      description: e.description || null,
      timestamp: e.timestamp,
      is_completed: e.is_completed,
    }))

    const { error: eventsError } = await supabase
      .from('tracking_events')
      .insert(events)

    if (eventsError) {
      console.error('Events insert error:', eventsError)
      // Don't fail the whole request — shipment was created
    }
  }

  return NextResponse.json(
    { data: { ...shipment, tracking_number: trackingNumber } },
    { status: 201 }
  )
}
