import { ShipmentStatus } from './database.types'

/**
 * Generate a ShipNova tracking number in format SN-YYYY-XXXX
 * where XXXX is a random 4-character alphanumeric string.
 */
export function generateTrackingNumber(): string {
  const year = new Date().getFullYear()
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const random = Array.from({ length: 4 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('')
  return `SN-${year}-${random}`
}

/**
 * Map shipment status to display metadata.
 */
export const STATUS_CONFIG: Record<ShipmentStatus, {
  label: string
  color: string
  bgColor: string
  textColor: string
  icon: string
  progressPct: number
}> = {
  Processing: {
    label: 'Processing',
    color: '#eab308',
    bgColor: '#fef9c3',
    textColor: '#713f12',
    icon: '⏳',
    progressPct: 15,
  },
  'In Transit': {
    label: 'In Transit',
    color: '#0ea5e9',
    bgColor: '#e0f2fe',
    textColor: '#0c4a6e',
    icon: '✈️',
    progressPct: 55,
  },
  'Out for Delivery': {
    label: 'Out for Delivery',
    color: '#f97316',
    bgColor: '#ffedd5',
    textColor: '#7c2d12',
    icon: '🚚',
    progressPct: 85,
  },
  Delivered: {
    label: 'Delivered',
    color: '#22c55e',
    bgColor: '#dcfce7',
    textColor: '#14532d',
    icon: '✅',
    progressPct: 100,
  },
}

/**
 * Format a timestamp for display.
 */
export function formatTimestamp(timestamp: string): string {
  return new Date(timestamp).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Format a date string for display.
 */
export function formatDate(dateStr: string | null): string {
  if (!dateStr) return 'TBD'
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Validate tracking number format.
 */
export function isValidTrackingNumber(trackingNumber: string): boolean {
  return /^SN-\d{4}-[A-Z0-9]{4}$/.test(trackingNumber.toUpperCase())
}

/**
 * Merge class names conditionally.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
