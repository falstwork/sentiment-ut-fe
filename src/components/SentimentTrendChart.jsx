import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { useAnalyticsTrends } from '../hooks/useAnalytics'

export default function SentimentTrendChart() {
  const { data, isLoading, error } = useAnalyticsTrends(7)

  const chartData = data?.data?.map((item) => ({
    date: new Date(item.date).toLocaleDateString('en-US', { weekday: 'short' }),
    positive: item.positive,
    neutral: item.neutral,
    negative: item.negative,
    fullDate: item.date,
  })) || []

  if (isLoading) {
    return (
      <section className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-48 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-64 mb-10"></div>
          <div className="h-80 bg-gray-100 rounded"></div>
        </div>
      </section>
    )
  }

  if (error || !data) {
    return (
      <section className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 text-center">Unable to load trend data</p>
      </section>
    )
  }

  return (
    <section className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h3 className="font-headline text-xl font-bold text-primary">Sentiment Trend (7 Days)</h3>
          <p className="text-gray-500 text-sm font-medium">Temporal analysis of institutional feedback</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 text-[10px] font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-sent-pos"></span> Positive
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 text-[10px] font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-sent-neu"></span> Neutral
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 text-[10px] font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-sent-neg"></span> Negative
          </div>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#52b788" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#52b788" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorNeutral" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f87171" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#64748b', fontWeight: 'bold' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
            />
            <Area
              type="monotone"
              dataKey="positive"
              stroke="#52b788"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPositive)"
              dot={{ fill: '#52b788', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="neutral"
              stroke="#94a3b8"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorNeutral)"
              dot={{ fill: '#94a3b8', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="negative"
              stroke="#f87171"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorNegative)"
              dot={{ fill: '#f87171', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
