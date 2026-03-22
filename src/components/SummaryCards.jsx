import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { useAnalyticsSummary } from '../hooks/useAnalytics'

export default function SummaryCards() {
  const { data, isLoading, error } = useAnalyticsSummary(7)

  if (isLoading) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-24 mb-4"></div>
            <div className="h-10 bg-gray-200 rounded w-32"></div>
          </div>
        ))}
      </section>
    )
  }

  if (error || !data) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm col-span-3 text-center text-gray-500">
          Unable to load summary data. Please check if the backend server is running.
        </div>
      </section>
    )
  }

  const { total_mentions, total_mentions_change, sentiment_breakdown, sentiment_change, trend } = data

  const TrendIcon = trend === 'improving' ? TrendingUp : trend === 'declining' ? TrendingDown : Minus
  const trendColor = trend === 'improving' ? 'text-sent-pos' : trend === 'declining' ? 'text-sent-neg' : 'text-sent-neu'

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Total Data Card */}
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
        <div>
          <p className="text-gray-500 font-semibold text-xs uppercase tracking-widest mb-2">Total Data Points</p>
          <h3 className="font-headline text-4xl font-bold text-primary">{total_mentions.toLocaleString()}</h3>
        </div>
        <div className="mt-6 flex items-center gap-2 text-sent-pos bg-green-50 w-fit px-3 py-1 rounded-full">
          <TrendingUp size={16} />
          <span className="text-xs font-bold">+{total_mentions_change}% vs last week</span>
        </div>
      </div>

      {/* Sentiment Mix Card */}
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
        <p className="text-gray-500 font-semibold text-xs uppercase tracking-widest mb-4">Overall Sentiment</p>
        <div className="flex h-4 w-full rounded-full overflow-hidden mb-6 bg-gray-100 p-0.5 border border-gray-200/10">
          <div
            className="pos-gradient h-full rounded-full transition-all"
            style={{ width: `${sentiment_breakdown?.positive || 0}%` }}
            title="Positive"
          ></div>
          <div
            className="neu-gradient h-full rounded-full -ml-1 transition-all"
            style={{ width: `${sentiment_breakdown?.neutral || 0}%` }}
            title="Neutral"
          ></div>
          <div
            className="neg-gradient h-full rounded-full -ml-1 transition-all"
            style={{ width: `${sentiment_breakdown?.negative || 0}%` }}
            title="Negative"
          ></div>
        </div>
        <div className="flex justify-between text-[11px] font-bold">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sent-pos"></span>
            {sentiment_breakdown?.positive || 0}% Positive
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sent-neu"></span>
            {sentiment_breakdown?.neutral || 0}% Neutral
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sent-neg"></span>
            {sentiment_breakdown?.negative || 0}% Negative
          </span>
        </div>
      </div>

      {/* Trend Indicator */}
      <div className="ut-gradient text-white p-8 rounded-xl relative overflow-hidden group shadow-lg hover:shadow-xl transition-all">
        <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-9xl">analytics</span>
        </div>
        <p className="text-white/60 font-semibold text-xs uppercase tracking-widest mb-2">Trend Velocity</p>
        <div className="flex items-center gap-2">
          <TrendIcon size={36} className={trendColor.replace('text-', 'text-white')} />
          <h3 className="font-headline text-4xl font-bold">
            {sentiment_change?.positive >= 0 ? '+' : ''}{sentiment_change?.positive || 0}%
          </h3>
        </div>
        <p className="text-white/80 mt-2 text-sm font-medium">
          Growth in positive sentiment over the last 24 hours.
        </p>
      </div>
    </section>
  )
}
