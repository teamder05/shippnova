import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TrackingResult from '@/components/TrackingResult'
import { supabase } from '@/lib/supabase'
import type { ShipmentWithEvents } from '@/lib/database.types'

interface Props {
  params: { number: string }
}

/**
 * Fetch shipment with tracking events for a given tracking number.
 * Called at request time (SSR) for fresh data + SEO.
 */
async function getShipment(trackingNumber: string): Promise<ShipmentWithEvents | null> {
  const { data, error } = await supabase
    .from('shipments')
    .select(`
      *,
      tracking_events (
        *
      )
    `)
    .eq('tracking_number', trackingNumber.toUpperCase())
    .single()

  if (error || !data) return null

  // Sort events by timestamp
  if (data.tracking_events) {
    data.tracking_events.sort(
      (a: any, b: any) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )
  }

  return data as ShipmentWithEvents
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const shipment = await getShipment(params.number)
  if (!shipment) {
    return { title: 'Shipment Not Found | ShipNova' }
  }
  return {
    title: `Tracking ${shipment.tracking_number} — ${shipment.status} | ShipNova`,
    description: `Track shipment ${shipment.tracking_number} from ${shipment.sender_city} to ${shipment.receiver_city}. Current status: ${shipment.status}.`,
    robots: { index: false, follow: false }, // Don't index individual tracking pages
  }
}

export default async function TrackPage({ params }: Props) {
  const shipment = await getShipment(params.number)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 py-8 px-4">
        <div className="max-w-3xl mx-auto">
          {shipment ? (
            <TrackingResult shipment={shipment} />
          ) : (
            <TrackingNotFound trackingNumber={params.number} />
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

function TrackingNotFound({ trackingNumber }: { trackingNumber: string }) {
  return (
    <div className="fade-up">
      <a
        href="/"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
        </svg>
        Back to tracking
      </a>

      <div className="card p-12 text-center">
        <div className="text-6xl mb-4">📭</div>
        <h2 className="font-heading text-2xl font-bold text-slate-800 mb-2">
          Shipment Not Found
        </h2>
        <p className="text-slate-500 mb-1">
          No shipment found for tracking number:{' '}
          <span className="font-semibold text-slate-700 font-mono">{trackingNumber}</span>
        </p>
        <p className="text-slate-400 text-sm mb-8">
          Please double-check your tracking number and try again.
        </p>
        <a href="/" className="btn-primary">
          Try Another Number
        </a>
      </div>
    </div>
  )
}
