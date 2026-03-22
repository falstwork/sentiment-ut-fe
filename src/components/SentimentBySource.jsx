import { useAnalyticsBySource } from '../hooks/useAnalytics'

export default function SentimentBySource() {
  const { data, isLoading, error } = useAnalyticsBySource()

  const sourceColors = {
    'YouTube': 'bg-accent-blue',
    'Twitter (X)': 'bg-accent-blue/70',
    'Reddit': 'bg-accent-blue/40',
    'Google News': 'bg-accent-blue/20',
  }

  if (isLoading) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-40 mb-8"></div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="mb-6">
              <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
              <div className="h-2.5 bg-gray-100 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error || !data?.data) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 text-center">Unable to load source data</p>
      </div>
    )
  }

  return (
    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
      <h3 className="font-headline text-lg font-bold text-primary mb-8">Sentiment by Source</h3>
      <div className="space-y-6">
        {data.data.map((source, index) => (
          <div key={source.source} className="space-y-2">
            <div className="flex justify-between text-sm font-semibold">
              <span className="">{source.source}</span>
              <span className="text-primary">{source.percentage}%</span>
            </div>
            <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${sourceColors[source.source] || 'bg-gray-400'} transition-all duration-500`}
                style={{ width: `${source.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
        {data.data.length === 0 && (
          <p className="text-gray-500 text-sm text-center">No source data available</p>
        )}
      </div>
    </div>
  )
}
