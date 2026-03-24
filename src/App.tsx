import { useEffect, useState } from 'react'
import featuresData from '../features-data.json'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ValueProps from './components/ValueProps'
import PlatformFeatures from './components/PlatformFeatures'
import Features from './components/Features'
import UseCases from './components/UseCases'
import Statistics from './components/Statistics'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import './App.css'

const statisticsData = [
  { value: '30+', label: '合作船公司', icon: 'ship' },
  { value: '200+', label: '覆盖国家和地区', icon: 'globe' },
  { value: '1000+', label: '全球港口', icon: 'anchor' },
  { value: '10000+', label: '每日运价更新', icon: 'trending' },
  { value: '99.9%', label: '系统可用性', icon: 'check' },
  { value: '<3秒', label: '平均响应时间', icon: 'zap' },
]

function App() {
  const [data] = useState(featuresData)

  useEffect(() => {
    document.title = '蓝鳛Bluefish - 让国际物流更简单、更透明、更智能'
  }, [])

  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <ValueProps items={data.coreBusiness} />
        <PlatformFeatures />
        <Features routes={data.shippingRoutes} />
        <UseCases multimodal={data.multimodal} ecommerce={data.crossBorderEcommerce} />
        <Statistics items={statisticsData} />
        <CTASection cta={data.cta} />
      </main>
      <Footer contact={data.contact} tagline={data.tagline} slogan={data.slogan} />
    </div>
  )
}

export default App
