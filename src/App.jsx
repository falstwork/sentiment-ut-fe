import { useState } from 'react'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-12">
        <Dashboard />
      </main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-primary text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 flex items-center justify-center rounded">
            <span className="material-symbols-outlined text-white text-lg">school</span>
          </div>
          <div>
            <h4 className="font-headline font-bold text-lg leading-none">UT Intelligence</h4>
            <p className="text-[10px] text-white/60 font-semibold uppercase tracking-widest mt-1">Institutional Research & AI</p>
          </div>
        </div>
        <div className="flex gap-8 text-sm font-medium text-white/70">
          <a className="hover:text-secondary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-secondary transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-secondary transition-colors" href="#">Data Privacy</a>
          <a className="hover:text-secondary transition-colors" href="#">Support</a>
        </div>
        <p className="text-xs text-white/40 font-medium">© 2024 UT Intelligence. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default App
