# Sentiment UT Frontend

Frontend React untuk Sentimen Analisis Dashboard Universitas Terbuka.

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **State/Data**: TanStack React Query
- **Icons**: Lucide React

## Installation

1. Install dependencies:
```bash
npm install
```

2. Development:
```bash
npm run dev
```

3. Build:
```bash
npm run build
```

4. Preview build:
```bash
npm run preview
```

## Configuration

Frontend menggunakan proxy ke backend. Pastikan backend berjalan di `http://localhost:8000`.

Untuk production, set `VITE_API_BASE_URL` environment variable.

## Features

- **Dashboard Overview**: Summary cards dengan total mentions, sentiment mix, trend indicator
- **Sentiment Trend Chart**: Line chart 7 hari dengan breakdown positive/neutral/negative
- **Sentiment by Source**: Bar chart breakdown per sumber
- **Volume Chart**: Area chart volume mentions over time
- **Keywords Panel**: Top 10 keywords dengan sentiment indicator
- **Trending Topics**: List topics yang sedang naik/turun
- **Mentions Table**: Paginated table dengan filter source & sentiment

## Project Structure

```
src/
├── api/
│   └── api.js          # API client functions
├── components/
│   ├── Header.jsx      # App header
│   ├── HeroSection.jsx # Hero section
│   ├── SummaryCards.jsx # Summary cards
│   ├── SentimentTrendChart.jsx
│   ├── SentimentBySource.jsx
│   ├── VolumeChart.jsx
│   ├── KeywordsPanel.jsx
│   ├── TrendingTopics.jsx
│   └── MentionsTable.jsx
├── hooks/
│   └── useAnalytics.js # React Query hooks
├── pages/
│   └── Dashboard.jsx   # Main dashboard
├── App.jsx
├── main.jsx
└── index.css
```

## UI Design

Menggunakan desain dari PRD dengan:
- Color palette: Primary (#003f7a), Secondary (#fecb00), Accent (#2d68ff)
- Sentiment colors: Positive (#52b788), Neutral (#94a3b8), Negative (#f87171)
- Font: Plus Jakarta Sans (headings), Inter (body)
