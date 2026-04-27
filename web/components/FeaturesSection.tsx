const features = [
  {
    icon: '📍',
    iconBg: '#fff7ed',
    title: 'Real-Time Tracking',
    description: 'Live updates at every checkpoint — from pickup to your doorstep.',
  },
  {
    icon: '🌐',
    iconBg: '#eff6ff',
    title: 'Global Coverage',
    description: 'Track shipments across 150+ countries with our worldwide carrier network.',
  },
  {
    icon: '🚀',
    iconBg: '#f0fdf4',
    title: 'Express Delivery',
    description: 'Next-day and same-day options for urgent shipments worldwide.',
  },
  {
    icon: '🔒',
    iconBg: '#fdf4ff',
    title: 'Secure & Insured',
    description: 'End-to-end security with full insurance coverage on all shipments.',
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl text-slate-800 mb-3">
            Why Businesses Choose ShipNova
          </h2>
          <p className="text-slate-500 max-w-md mx-auto">
            Built for reliability. Designed for transparency.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 fade-up-stagger">
          {features.map((f) => (
            <div
              key={f.title}
              className="card p-6 hover:-translate-y-1 hover:shadow-lg hover:border-orange-200 transition-all duration-200"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ background: f.iconBg }}
              >
                {f.icon}
              </div>
              <h3 className="font-heading font-semibold text-slate-800 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
