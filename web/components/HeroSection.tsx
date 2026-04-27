'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function HeroSection() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleTrack = async () => {
    const cleaned = trackingNumber.trim().toUpperCase()
    if (!cleaned) {
      setError('Please enter a tracking number')
      inputRef.current?.focus()
      return
    }
    setError('')
    setLoading(true)
    // Brief delay for UX feedback
    await new Promise((r) => setTimeout(r, 400))
    router.push(`/track/${encodeURIComponent(cleaned)}`)
  }

  return (
    <section className="relative bg-[#0a1628] overflow-hidden">
      {/* Background radial glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 65% 35%, rgba(249,115,22,0.09) 0%, transparent 50%), ' +
            'radial-gradient(ellipse at 20% 80%, rgba(14,165,233,0.06) 0%, transparent 45%)',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 py-24 sm:py-32 text-center fade-up">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-semibold px-4 py-2 rounded-full mb-6 tracking-wide">
          🌍 TRUSTED GLOBAL SHIPPING NETWORK
        </div>

        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight mb-4">
          Track Your Shipment{' '}
          <span className="text-orange-400">Anywhere</span>
          <br className="hidden sm:block" /> in the World
        </h1>

        <p className="text-slate-400 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Real-time updates at every step. Enter your ShipNova tracking number below.
        </p>

        {/* Search form */}
        <div className="max-w-lg mx-auto">
          <div
            className={`flex items-center bg-white rounded-2xl p-2 shadow-2xl shadow-black/30 transition-all ${
              error ? 'ring-2 ring-red-400' : ''
            }`}
          >
            <svg
              className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.49 19l-5-5A6.5 6.5 0 1 0 3 9.5a6.5 6.5 0 0 0 10.44 5.21l5 5L20.49 19zM9.5 14a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={trackingNumber}
              onChange={(e) => {
                setTrackingNumber(e.target.value)
                setError('')
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
              placeholder="e.g. SN-2024-AB3X"
              className="flex-1 bg-transparent px-3 py-2 text-slate-800 placeholder:text-slate-400 text-base focus:outline-none"
              disabled={loading}
            />
            <button
              onClick={handleTrack}
              disabled={loading}
              className="btn-primary text-sm py-2.5 px-5 rounded-xl"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Searching…
                </span>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  Track
                </>
              )}
            </button>
          </div>
          {error && (
            <p className="text-red-400 text-sm mt-2 text-left pl-2">{error}</p>
          )}
          <p className="text-slate-500 text-xs mt-3">
            Format: SN-YYYY-XXXX — find this in your shipping confirmation email
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-16 fade-up-stagger">
          {[
            { num: '150+', label: 'Countries' },
            { num: '2M+', label: 'Packages Tracked' },
            { num: '99.8%', label: 'On-Time Delivery' },
            { num: '24/7', label: 'Live Support' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading font-extrabold text-2xl text-white">{s.num}</div>
              <div className="text-slate-500 text-xs mt-1 tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
