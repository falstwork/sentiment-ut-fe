import { useAnalyticsKeywords } from '../hooks/useAnalytics'

export default function KeywordsPanel() {
  const { data, isLoading, error } = useAnalyticsKeywords(10, 7)

  const getSentimentStyle = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-50 border-green-100 text-sent-pos'
      case 'negative':
        return 'bg-red-50 border-red-100 text-sent-neg'
      default:
        return 'bg-gray-50 border-gray-200 text-sent-neu'
    }
  }

  const getDotStyle = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-sent-pos'
      case 'negative':
        return 'bg-sent-neg'
      default:
        return 'bg-sent-neu'
    }
  }

  if (isLoading) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-32 mb-6"></div>
          <div className="flex flex-wrap gap-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-10 bg-gray-100 rounded-full w-24"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error || !data?.data) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 text-center">Unable to load keywords</p>
      </div>
    )
  }

  return (
    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
      <h3 className="font-headline text-lg font-bold text-primary mb-6">Top Keywords</h3>
      <div className="flex flex-wrap gap-3">
        {data.data.map((item, index) => (
          <span
            key={index}
            className={`px-5 py-2.5 border rounded-full text-sm font-bold flex items-center gap-2 hover:opacity-80 transition-colors cursor-default ${getSentimentStyle(item.sentiment)}`}
          >
            {item.keyword}
            <span className={`w-2 h-2 rounded-full ${getDotStyle(item.sentiment)}`}></span>
          </span>
        ))}
        {data.data.length === 0 && (
          <p className="text-gray-500 text-sm">No keywords available</p>
        )}
      </div>
    </div>
  )
}
