import { TrendingUp, TrendingDown } from 'lucide-react'
import { useAnalyticsTrending } from '../hooks/useAnalytics'

export default function TrendingTopics() {
  const { data, isLoading, error } = useAnalyticsTrending()

  if (isLoading) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-36 mb-6"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex justify-between items-center mb-5">
              <div className="h-4 bg-gray-200 rounded w-40"></div>
              <div className="h-6 bg-gray-100 rounded w-12"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error || !data?.data) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 text-center">Unable to load trending topics</p>
      </div>
    )
  }

  return (
    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
      <h3 className="font-headline text-lg font-bold text-primary mb-6">Trending Topics</h3>
      <div className="space-y-5">
        {data.data.map((topic, index) => (
          <div key={index} className="flex justify-between items-center group cursor-pointer">
            <span className="text-sm font-bold text-gray-800 group-hover:text-accent-blue transition-colors">
              {topic.topic}
            </span>
            <span className={`flex items-center gap-1 text-xs font-extrabold px-2 py-1 rounded ${
              topic.direction === 'up'
                ? 'text-sent-pos bg-green-50'
                : 'text-sent-neg bg-red-50'
            }`}>
              {topic.direction === 'up' ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              {topic.change_percentage > 0 ? '+' : ''}{topic.change_percentage}%
            </span>
          </div>
        ))}
        {data.data.length === 0 && (
          <p className="text-gray-500 text-sm text-center">No trending topics available</p>
        )}
      </div>
    </div>
  )
}
