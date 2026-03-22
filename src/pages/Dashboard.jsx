import { useState } from 'react'
import SummaryCards from '../components/SummaryCards'
import SentimentTrendChart from '../components/SentimentTrendChart'
import SentimentBySource from '../components/SentimentBySource'
import VolumeChart from '../components/VolumeChart'
import KeywordsPanel from '../components/KeywordsPanel'
import TrendingTopics from '../components/TrendingTopics'
import MentionsTable from '../components/MentionsTable'
import HeroSection from '../components/HeroSection'

export default function Dashboard() {
  return (
    <>
      <HeroSection />
      <SummaryCards />
      <SentimentTrendChart />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SentimentBySource />
        <VolumeChart />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <KeywordsPanel />
        <TrendingTopics />
      </div>
      <MentionsTable />
    </>
  )
}
