import { useState } from 'react'
import { ChevronLeft, ChevronRight, Video, MessageCircle, Users, Newspaper } from 'lucide-react'
import { useMentions } from '../hooks/useAnalytics'

const SOURCE_ICONS = {
  'YouTube': Video,
  'Twitter (X)': MessageCircle,
  'Reddit': Users,
  'Google News': Newspaper,
}

const SOURCE_COLORS = {
  'YouTube': 'text-sent-neg',
  'Twitter (X)': 'text-accent-blue',
  'Reddit': 'text-orange-600',
  'Google News': 'text-primary',
}

export default function MentionsTable() {
  const [page, setPage] = useState(1)
  const [sourceFilter, setSourceFilter] = useState('')
  const [sentimentFilter, setSentimentFilter] = useState('')

  const limit = 10
  const { data, isLoading, error } = useMentions({
    page,
    limit,
    source: sourceFilter || undefined,
    sentiment: sentimentFilter || undefined,
  })

  const handleSourceChange = (e) => {
    setSourceFilter(e.target.value)
    setPage(1)
  }

  const handleSentimentChange = (e) => {
    setSentimentFilter(e.target.value)
    setPage(1)
  }

  const getSentimentStyle = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-50 text-sent-pos'
      case 'negative':
        return 'bg-red-50 text-sent-neg'
      default:
        return 'bg-gray-100 text-sent-neu'
    }
  }

  const getSentimentDot = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-sent-pos'
      case 'negative':
        return 'bg-sent-neg'
      default:
        return 'bg-sent-neu'
    }
  }

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Unknown'

    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} min ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
    return date.toLocaleDateString()
  }

  const SourceIcon = ({ source }) => {
    const Icon = SOURCE_ICONS[source] || MessageCircle
    const colorClass = SOURCE_COLORS[source] || 'text-gray-500'
    return <Icon size={18} className={colorClass} />
  }

  const renderPagination = () => {
    if (!data?.pagination) return null

    const { page: currentPage, total_pages, total } = data.pagination
    const pages = []

    // Generate page numbers to show
    let startPage = Math.max(1, currentPage - 2)
    let endPage = Math.min(total_pages, startPage + 4)

    if (endPage - startPage < 4) {
      startPage = Math.max(1, endPage - 4)
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }

    return (
      <div className="flex gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-200 hover:bg-white text-gray-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={18} />
        </button>

        {startPage > 1 && (
          <>
            <button
              onClick={() => setPage(1)}
              className="px-4 py-2 rounded-lg hover:bg-white text-gray-600 text-sm font-extrabold transition-all"
            >
              1
            </button>
            {startPage > 2 && <span className="px-2 py-2 text-gray-400">...</span>}
          </>
        )}

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`px-4 py-2 rounded-lg text-sm font-extrabold transition-all ${
              p === currentPage
                ? 'bg-primary text-white'
                : 'hover:bg-white text-gray-600'
            }`}
          >
            {p}
          </button>
        ))}

        {endPage < total_pages && (
          <>
            {endPage < total_pages - 1 && <span className="px-2 py-2 text-gray-400">...</span>}
            <button
              onClick={() => setPage(total_pages)}
              className="px-4 py-2 rounded-lg hover:bg-white text-gray-600 text-sm font-extrabold transition-all"
            >
              {total_pages}
            </button>
          </>
        )}

        <button
          onClick={() => setPage((p) => Math.min(total_pages, p + 1))}
          disabled={currentPage === total_pages}
          className="p-2 rounded-lg border border-gray-200 hover:bg-white text-gray-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    )
  }

  return (
    <section className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
      {/* Header */}
      <div className="px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-gray-100 bg-gray-50/50">
        <h3 className="font-headline text-lg font-bold text-primary">Recent Mentions Feed</h3>
        <div className="flex gap-3">
          <select
            className="bg-white border border-gray-200 rounded-lg text-[11px] font-bold px-4 py-2 focus:ring-1 focus:ring-primary outline-none"
            value={sourceFilter}
            onChange={handleSourceChange}
          >
            <option value="">All Sources</option>
            <option value="youtube">YouTube</option>
            <option value="twitter">Twitter (X)</option>
            <option value="reddit">Reddit</option>
            <option value="rss">Google News</option>
          </select>
          <select
            className="bg-white border border-gray-200 rounded-lg text-[11px] font-bold px-4 py-2 focus:ring-1 focus:ring-primary outline-none"
            value={sentimentFilter}
            onChange={handleSentimentChange}
          >
            <option value="">All Sentiment</option>
            <option value="positive">Positive</option>
            <option value="neutral">Neutral</option>
            <option value="negative">Negative</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="p-8 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-4 mb-4 pb-4 border-b border-gray-100">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-4 bg-gray-100 rounded w-64"></div>
                <div className="h-4 bg-gray-100 rounded w-24"></div>
                <div className="h-4 bg-gray-100 rounded w-16"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-8 text-center text-gray-500">
            Unable to load mentions. Please check if the backend server is running.
          </div>
        ) : !data?.data || data.data.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No mentions found
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50/30 text-[10px] font-extrabold text-gray-500 uppercase tracking-widest">
              <tr>
                <th className="px-8 py-4">Source</th>
                <th className="px-8 py-4">Content Preview</th>
                <th className="px-8 py-4">Sentiment</th>
                <th className="px-8 py-4">URL</th>
                <th className="px-8 py-4 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/50">
              {data.data.map((mention) => (
                <tr key={mention.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2.5 text-sm font-semibold">
                      <SourceIcon source={mention.source} />
                      {mention.source}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm text-gray-800 font-medium truncate max-w-sm">
                      {mention.content}
                    </p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold ${getSentimentStyle(mention.sentiment)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${getSentimentDot(mention.sentiment)}`}></span>
                      {mention.sentiment.charAt(0).toUpperCase() + mention.sentiment.slice(1)}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-[11px]">
                    {mention.url && !mention.url.includes('example.com') ? (
                      <a
                        href={mention.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-bold"
                      >
                        Link
                      </a>
                    ) : (
                      <span className="text-gray-300 italic">---</span>
                    )}
                  </td>
                  <td className="px-8 py-6 text-right text-[11px] font-bold text-gray-400/60">
                    {formatTimeAgo(mention.posted_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer */}
      <div className="px-8 py-6 flex flex-col md:flex-row justify-between items-center bg-gray-50/30 gap-4">
        <p className="text-[11px] font-bold text-gray-400/70 uppercase tracking-widest">
          Showing {data?.data?.length || 0} of {data?.pagination?.total || 0} entries
        </p>
        {renderPagination()}
      </div>
    </section>
  )
}
