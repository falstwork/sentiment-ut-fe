import { useQuery } from '@tanstack/react-query'
import {
  getHealth,
  getAnalyticsSummary,
  getAnalyticsTrends,
  getAnalyticsKeywords,
  getAnalyticsVolume,
  getAnalyticsBySource,
  getAnalyticsTrending,
  getMentions,
  getSources,
  triggerFetch,
} from '../api/api'

// Health check
export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
    refetchInterval: 60000,
  })
}

// Analytics summary
export function useAnalyticsSummary(days = 7) {
  return useQuery({
    queryKey: ['analytics', 'summary', days],
    queryFn: () => getAnalyticsSummary(days),
    refetchInterval: 300000,
  })
}

// Analytics trends
export function useAnalyticsTrends(days = 30) {
  return useQuery({
    queryKey: ['analytics', 'trends', days],
    queryFn: () => getAnalyticsTrends(days),
  })
}

// Analytics keywords
export function useAnalyticsKeywords(limit = 20, days = 7) {
  return useQuery({
    queryKey: ['analytics', 'keywords', limit, days],
    queryFn: () => getAnalyticsKeywords(limit, days),
  })
}

// Analytics volume
export function useAnalyticsVolume(days = 30) {
  return useQuery({
    queryKey: ['analytics', 'volume', days],
    queryFn: () => getAnalyticsVolume(days),
  })
}

// Analytics by source
export function useAnalyticsBySource() {
  return useQuery({
    queryKey: ['analytics', 'by-source'],
    queryFn: getAnalyticsBySource,
  })
}

// Analytics trending
export function useAnalyticsTrending() {
  return useQuery({
    queryKey: ['analytics', 'trending'],
    queryFn: getAnalyticsTrending,
  })
}

// Mentions
export function useMentions({ page = 1, limit = 20, source, sentiment, search } = {}) {
  return useQuery({
    queryKey: ['mentions', { page, limit, source, sentiment, search }],
    queryFn: () => getMentions({ page, limit, source, sentiment, search }),
  })
}

// Sources
export function useSources() {
  return useQuery({
    queryKey: ['sources'],
    queryFn: getSources,
  })
}

// Trigger fetch mutation
export function useTriggerFetch() {
  return useQuery({
    queryKey: ['triggerFetch'],
    queryFn: () => triggerFetch(),
    enabled: false,
  })
}
