import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/database.types'

/**
 * DELETE /api/delete-shipment?id=SHIPMENT_UUID
 *
 * Protected endpoint — permanently deletes a shipment and its events.
 */

function verifyApiKey(request: NextRequest): boolean {
  const auth = request.headers.get('Authorization')
  return auth === `Bearer ${process.env.API_SECRET_KEY}`
}

export async function DELETE(request: NextRequest) {
  if (!verifyApiKey(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  if (!id) {
    return NextResponse.json({ error: 'Missing shipment id' }, { status: 400 })
  }

  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // Cascade delete — tracking_events deleted first due to FK constraint
  const { error: eventsError } = await supabase
    .from('tracking_events')
    .delete()
    .eq('shipment_id', id)

  if (eventsError) {
    console.error('Events delete error:', eventsError)
    return NextResponse.json({ error: 'Failed to delete tracking events' }, { status: 500 })
  }

  const { error: shipmentError } = await supabase
    .from('shipments')
    .delete()
    .eq('id', id)

  if (shipmentError) {
    console.error('Shipment delete error:', shipmentError)
    return NextResponse.json({ error: 'Failed to delete shipment' }, { status: 500 })
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
