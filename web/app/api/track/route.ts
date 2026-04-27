import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/database.types'

/**
 * GET /api/track?number=SN-2024-XXXX
 *
 * Public endpoint — returns shipment details + tracking events.
 * Rate limiting should be configured at the edge (Vercel or Cloudflare).
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const trackingNumber = searchParams.get('number')?.toUpperCase().trim()

  if (!trackingNumber) {
    return NextResponse.json(
      { error: 'Missing tracking number. Use ?number=SN-YYYY-XXXX' },
      { status: 400 }
    )
  }

  // Use service-role key only on the server (never expose to client)
  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const { data, error } = await supabase
    .from('shipments')
    .select(`
      id,
      tracking_number,
      status,
      service_type,
      sender_name,
      sender_company,
      sender_city,
      sender_country,
      receiver_name,
      receiver_company,
      receiver_city,
      receiver_country,
      receiver_address,
      estimated_delivery,
      created_at,
      updated_at,
      tracking_events (
        id,
        status,
        location,
        description,
        timestamp,
        is_completed
      )
    `)
    .eq('tracking_number', trackingNumber)
    .single()

  if (error || !data) {
    return NextResponse.json(
      { error: 'Shipment not found', tracking_number: trackingNumber },
      { status: 404 }
    )
  }

  // Sort events chronologically
  if (data.tracking_events) {
    (data.tracking_events as any[]).sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )
  }

  return NextResponse.json({ data }, { status: 200 })
}
