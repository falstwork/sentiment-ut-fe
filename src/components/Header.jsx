import { Bell, Settings, Search, RefreshCw } from 'lucide-react'
import { useHealth } from '../hooks/useAnalytics'

export default function Header() {
  const { data: health } = useHealth()

  return (
    <header className="bg-white border-b border-outline-variant/30 sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-sm">
            <span className="material-symbols-outlined text-white">school</span>
          </div>
          <div>
            <h1 className="font-headline font-extrabold text-primary text-xl tracking-tighter leading-none">UT Intelligence</h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">Academic Sentiment AI</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a className="text-sm font-semibold text-primary hover:text-accent-blue transition-colors" href="#">Dashboard</a>
          <a className="text-sm font-semibold text-gray-500 hover:text-primary transition-colors" href="#">Analytics</a>
          <a className="text-sm font-semibold text-gray-500 hover:text-primary transition-colors" href="#">Mentions</a>
          <a className="text-sm font-semibold text-gray-500 hover:text-primary transition-colors" href="#">Settings</a>
        </nav>

        {/* System Status Indicators */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
            <span className="w-2 h-2 rounded-full bg-sent-pos animate-pulse"></span>
            <span className="text-[11px] font-bold text-sent-pos uppercase tracking-tight">System Live</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-500 hover:bg-surface-variant rounded-full transition-colors relative">
              <Bell size={20} className="material-symbols-outlined" />
              <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-error rounded-full"></span>
            </button>
            <button className="p-2 text-gray-500 hover:bg-surface-variant rounded-full transition-colors">
              <Settings size={20} className="material-symbols-outlined" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
