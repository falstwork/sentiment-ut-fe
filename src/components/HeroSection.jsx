import { Search, Download } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200/20 pb-10">
      <div>
        <h2 className="font-headline font-bold text-4xl text-primary tracking-tight">Academic Pulse</h2>
        <p className="text-gray-500 mt-2 text-lg font-medium">Real-time institutional feedback and sentiment analysis dashboard.</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" size={18} />
          <input
            className="w-full bg-gray-100 border-none rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
            placeholder="Search insights..."
            type="text"
          />
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-headline font-bold text-sm hover:shadow-lg hover:bg-opacity-95 transition-all flex items-center gap-2">
          <Download size={18} />
          Export Report
        </button>
      </div>
    </section>
  )
}
