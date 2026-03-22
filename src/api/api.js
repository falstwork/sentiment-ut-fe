const API_BASE = '/api'

async function fetchAPI(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`)
  }

  return response.json()
}

// Health check
export async function getHealth() {
  return fetchAPI('/health')
}

// Analytics endpoints
export async function getAnalyticsSummary(days = 7) {
  return fetchAPI(`/analytics/summary?days=${days}`)
}

export async function getAnalyticsTrends(days = 30) {
  return fetchAPI(`/analytics/trends?days=${days}`)
}

export async function getAnalyticsKeywords(limit = 20, days = 7) {
  return fetchAPI(`/analytics/keywords?limit=${limit}&days=${days}`)
}

export async function getAnalyticsVolume(days = 30) {
  return fetchAPI(`/analytics/volume?days=${days}`)
}

export async function getAnalyticsBySource() {
  return fetchAPI('/analytics/by-source')
}

export async function getAnalyticsTrending() {
  return fetchAPI('/analytics/trending')
}

// Mentions endpoints
export async function getMentions({ page = 1, limit = 20, source, sentiment, search } = {}) {
  const params = new URLSearchParams({ page, limit })
  if (source) params.append('source', source)
  if (sentiment) params.append('sentiment', sentiment)
  if (search) params.append('search', search)

  return fetchAPI(`/mentions/recent?${params.toString()}`)
}

export async function getMentionDetail(id) {
  return fetchAPI(`/mentions/${id}`)
}

// Sources endpoints
export async function getSources() {
  return fetchAPI('/sources')
}

export async function triggerFetch(source = null) {
  const body = source ? { source } : {}
  return fetchAPI('/fetch/manual', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}
