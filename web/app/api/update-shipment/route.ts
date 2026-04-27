import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/database.types'

/**
 * PUT /api/update-shipment
 *
 * Protected endpoint — updates shipment details and replaces tracking events.
 * Body: { id: string, ...shipment fields, tracking_events?: [] }
 */

function verifyApiKey(request: NextRequest): boolean {
  const auth = request.headers.get('Authorization')
  return auth === `Bearer ${process.env.API_SECRET_KEY}`
}

export async function PUT(request: NextRequest) {
  if (!verifyApiKey(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: any
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (!body.id) {
    return NextResponse.json({ error: 'Missing shipment id' }, { status: 400 })
  }

  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { tracking_events, id, ...shipmentUpdate } = body

  // Update shipment fields
  const { data: updatedShipment, error: updateError } = await supabase
    .from('shipments')
    .update({
      ...shipmentUpdate,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (updateError) {
    console.error('Update error:', updateError)
    return NextResponse.json({ error: 'Failed to update shipment' }, { status: 500 })
  }

  // Replace tracking events if provided
  if (Array.isArray(tracking_events)) {
    // Delete existing events
    await supabase.from('tracking_events').delete().eq('shipment_id', id)

    // Insert new events
    if (tracking_events.length > 0) {
      const events = tracking_events.map((e: any) => ({
        shipment_id: id,
        status: e.status,
        location: e.location,
        description: e.description || null,
        timestamp: e.timestamp,
        is_completed: e.is_completed,
      }))

      const { error: eventsError } = await supabase.from('tracking_events').insert(events)

      if (eventsError) {
        console.error('Events update error:', eventsError)
      }
    }
  }

  return NextResponse.json({ data: updatedShipment }, { status: 200 })
}
