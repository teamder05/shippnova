'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { ShipmentWithEvents, TrackingEvent } from '@/lib/database.types'
import { STATUS_CONFIG, formatTimestamp, formatDate } from '@/lib/utils'

interface Props {
  shipment: ShipmentWithEvents
}

export default function TrackingResult({ shipment }: Props) {
  const [copied, setCopied] = useState(false)
  const statusConfig = STATUS_CONFIG[shipment.status] || STATUS_CONFIG['Processing']
  const events = shipment.tracking_events || []
  const completedCount = events.filter((e) => e.is_completed).length
  const progressPct = statusConfig.progressPct

  const copyTrackingNumber = async () => {
    await navigator.clipboard.writeText(shipment.tracking_number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fade-up">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
        </svg>
        Back to tracking
      </Link>

      <div className="card overflow-hidden">
        {/* Header — dark navy with status */}
        <div className="bg-[#0a1628] px-6 py-6">
          <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">
            Tracking Number
          </div>
          <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
            <h1 className="font-heading font-bold text-2xl text-white tracking-wide">
              {shipment.tracking_number}
            </h1>
            <button
              onClick={copyTrackingNumber}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
                copied
                  ? 'bg-green-500/20 border-green-500/40 text-green-300'
                  : 'bg-white/10 border-white/20 text-white/70 hover:bg-white/20'
              }`}
            >
              {copied ? '✅ Copied!' : '📋 Copy'}
            </button>
          </div>

          {/* Status badge */}
          <span
            className="badge text-sm"
            style={{ background: statusConfig.bgColor + '33', color: statusConfig.bgColor }}
          >
            <span>{statusConfig.icon}</span>
            {statusConfig.label}
          </span>

          {/* Progress bar */}
          <div className="mt-5">
            <div className="flex justify-between text-xs text-slate-500 mb-2">
              <span>Delivery Progress</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full progress-bar"
                style={{
                  width: `${progressPct}%`,
                  background:
                    shipment.status === 'Delivered' ? '#22c55e' : '#f97316',
                }}
              />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Route */}
          <div className="bg-slate-50 rounded-xl p-4 grid grid-cols-[1fr_auto_1fr] gap-3 items-center">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">From</p>
              <p className="font-heading font-bold text-lg text-slate-800">{shipment.sender_city}</p>
              <p className="text-sm text-slate-500">{shipment.sender_country}</p>
            </div>
            <div className="text-orange-400 text-2xl">→</div>
            <div className="text-right">
              <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">To</p>
              <p className="font-heading font-bold text-lg text-slate-800">{shipment.receiver_city}</p>
              <p className="text-sm text-slate-500">{shipment.receiver_country}</p>
            </div>
          </div>

          {/* Detail cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailCard title="📤 Sender">
              <DetailRow label="Name" value={shipment.sender_name} />
              {shipment.sender_company && <DetailRow label="Company" value={shipment.sender_company} />}
              <DetailRow label="Location" value={`${shipment.sender_city}, ${shipment.sender_country}`} />
            </DetailCard>

            <DetailCard title="📥 Recipient">
              <DetailRow label="Name" value={shipment.receiver_name} />
              {shipment.receiver_company && <DetailRow label="Company" value={shipment.receiver_company} />}
              <DetailRow
                label="Address"
                value={shipment.receiver_address || `${shipment.receiver_city}, ${shipment.receiver_country}`}
              />
            </DetailCard>

            <DetailCard title="📦 Shipment Details">
              <DetailRow label="Service" value={shipment.service_type} />
              <DetailRow label="Est. Delivery" value={formatDate(shipment.estimated_delivery)} />
              <DetailRow
                label="Last Update"
                value={new Date(shipment.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              />
            </DetailCard>

            <DetailCard title="📊 Progress">
              <DetailRow label="Status" value={shipment.status} />
              <DetailRow label="Checkpoints" value={`${completedCount} / ${events.length}`} />
              <DetailRow label="Completion" value={`${progressPct}%`} />
            </DetailCard>
          </div>

          {/* Timeline */}
          {events.length > 0 && (
            <div>
              <h2 className="font-heading font-bold text-lg text-slate-800 mb-4">
                Shipment Timeline
              </h2>
              <div className="space-y-0">
                {events.map((event, idx) => (
                  <TimelineItem
                    key={event.id}
                    event={event}
                    isLast={idx === events.length - 1}
                    isActive={event.is_completed && (idx === completedCount - 1 || !events[idx + 1]?.is_completed)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Sub-components ── */

function DetailCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-2 text-sm border-b border-slate-200 pb-1.5 last:border-0 last:pb-0">
      <span className="text-slate-500 flex-shrink-0">{label}</span>
      <span className="font-medium text-slate-800 text-right">{value}</span>
    </div>
  )
}

function TimelineItem({
  event,
  isLast,
  isActive,
}: {
  event: TrackingEvent
  isLast: boolean
  isActive: boolean
}) {
  const dotClass = isActive
    ? 'bg-green-500 dot-active ring-4 ring-green-500/20'
    : event.is_completed
    ? 'bg-sky-400'
    : 'bg-slate-300'

  return (
    <div className="flex gap-4">
      {/* Dot + line */}
      <div className="flex flex-col items-center flex-shrink-0 w-5">
        <div className={`w-3.5 h-3.5 rounded-full mt-1 flex-shrink-0 ${dotClass}`} />
        {!isLast && <div className="w-px flex-1 bg-slate-200 my-1" />}
      </div>

      {/* Content */}
      <div className={`pb-5 ${isLast ? 'pb-0' : ''}`}>
        <p
          className={`font-semibold text-sm ${
            event.is_completed ? 'text-slate-800' : 'text-slate-400'
          }`}
        >
          {event.status}
        </p>
        <p className="text-xs text-slate-500 mt-0.5">{event.location}</p>
        {event.description && (
          <p className="text-xs text-slate-400 mt-0.5">{event.description}</p>
        )}
        <p className="text-xs text-slate-400 mt-1">{formatTimestamp(event.timestamp)}</p>
      </div>
    </div>
  )
}
