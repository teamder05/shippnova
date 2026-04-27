'use client'

import Link from 'next/link'

export default function Navbar() {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL || 'https://app.shippnova.com'

  return (
    <header className="sticky top-0 z-50 bg-[#0a1628] shadow-lg shadow-black/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center group-hover:bg-orange-400 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 11.5v-3h-6v3l-4-4 4-4v3h6v-3l4 4-4 4z"/>
            </svg>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-white">
            Ship<span className="text-orange-400">Nova</span>
          </span>
        </Link>

        {/* Nav items */}
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm text-slate-400">
            Fast. Reliable. Global.
          </span>
          <a
            href={adminUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white/70 hover:text-white transition-colors 
                       border border-white/20 hover:border-white/40 px-4 py-2 rounded-lg"
          >
            Admin Portal
          </a>
        </div>
      </nav>
    </header>
  )
}
