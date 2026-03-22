import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useAnalyticsVolume } from '../hooks/useAnalytics'

export default function VolumeChart() {
  const { data, isLoading, error } = useAnalyticsVolume(30)

  const chartData = data?.data?.map((item) => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    volume: item.volume,
  })) || []

  if (isLoading) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-40 mb-4"></div>
          <div className="h-56 bg-gray-100 rounded-lg"></div>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 text-center">Unable to load volume data</p>
      </div>
    )
  }

  return (
    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
      <h3 className="font-headline text-lg font-bold text-primary mb-4">Volume Over Time</h3>
      <div className="h-56 w-full bg-gradient-to-br from-primary/5 to-transparent rounded-lg flex items-center justify-center relative overflow-hidden border border-gray-200/10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 30 }}>
            <defs>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#003f7a" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#003f7a" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 'bold' }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#94a3b8' }}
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
            />
            <Area
              type="monotone"
              dataKey="volume"
              stroke="#003f7a"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorVolume)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-500 mt-4 italic">Monthly interaction volume across all tracked platforms.</p>
    </div>
  )
}
