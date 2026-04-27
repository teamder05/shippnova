export default function Footer() {
  return (
    <footer className="bg-[#0a1628] border-t border-white/5 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 11.5v-3h-6v3l-4-4 4-4v3h6v-3l4 4-4 4z"/>
            </svg>
          </div>
          <span className="font-heading font-bold text-white">
            Ship<span className="text-orange-400">Nova</span>
          </span>
        </div>
        <p className="text-slate-600 text-sm">
          © {new Date().getFullYear()} ShipNova. All rights reserved.
        </p>
        <div className="flex gap-5 text-sm text-slate-600">
          <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
          <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
          <a href="#" className="hover:text-slate-300 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  )
}
