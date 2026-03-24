import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Search,
  Calendar,
  Package,
  Bot,
  Box,
  Calculator,
  FileQuestion,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import './PlatformFeatures.css'

interface PlatformFeature {
  id: string
  icon: React.ReactNode
  title: string
  description: string
  highlights: string[]
  color: string
  category: string
}

const features: PlatformFeature[] = [
  {
    id: 'rate-query',
    icon: <Search size={28} />,
    title: '运价查询',
    description: '秒级响应，智能比价，覆盖全球主要航线，30+船公司实时运价透明可查',
    highlights: ['30+船公司实时运价', '150ms极速响应', '多箱型查询', '费用明细透明'],
    color: '#0ea5e9',
    category: '查询工具'
  },
  {
    id: 'schedule-query',
    icon: <Calendar size={28} />,
    title: '船期查询',
    description: '全球航线实时更新，精准船期信息，ETD/ETA预测助您合理安排物流计划',
    highlights: ['全球主要港口覆盖', 'ETD/ETA精准预测', '航线可视化', '热门航线排行'],
    color: '#8b5cf6',
    category: '查询工具'
  },
  {
    id: 'cargo-tracking',
    icon: <Package size={28} />,
    title: '货物追踪',
    description: '全程可视，实时掌控货物状态，异常预警让您的货物安全无忧',
    highlights: ['单票/批量追踪', '状态时间线展示', '异常实时预警', '地图可视化'],
    color: '#14b8a6',
    category: '查询工具'
  },
  {
    id: 'ai-customs',
    icon: <Bot size={28} />,
    title: 'AI报关助手',
    description: '智能归类，合规无忧，95%匹配精准度大幅降低申报错误率',
    highlights: ['HS编码智能归类', '95%匹配精准度', '申报要素生成', '合规性检查'],
    color: '#f59e0b',
    category: '智能工具'
  },
  {
    id: 'container-master',
    icon: <Box size={28} />,
    title: '集装箱大师',
    description: '智能装箱方案优化，空间利用率最大化，3D可视化预览装箱效果',
    highlights: ['AI最优装箱方案', '3D可视化预览', '多箱型对比', '装箱报告导出'],
    color: '#ec4899',
    category: '智能工具'
  },
  {
    id: 'tax-calculator',
    icon: <Calculator size={28} />,
    title: '全球税率查询',
    description: '覆盖全球200+国家和地区，精准计算税费，多币种实时换算',
    highlights: ['实时税率更新', '税费计算器', '多币种换算', '税率对比分析'],
    color: '#06b6d4',
    category: '计算工具'
  },
  {
    id: 'carbon-calculator',
    icon: <TrendingUp size={28} />,
    title: '碳排放计算器',
    description: '绿色物流，可持续发展，航线碳排放估算助力环保合规',
    highlights: ['碳排放估算', '方案对比', '环保报告生成', '碳中和建议'],
    color: '#22c55e',
    category: '计算工具'
  },
  {
    id: 'quick-quote',
    icon: <FileQuestion size={28} />,
    title: '快速询价',
    description: '一键提交，快速响应，多家报价对比助您选择最优方案',
    highlights: ['在线询价表单', '多家报价对比', '询价记录管理', '快速响应'],
    color: '#6366f1',
    category: '询价服务'
  }
]



const coreValues = [
  { icon: <Zap size={20} />, value: '70%', label: '效率提升', desc: '运价查询从小时级降至秒级' },
  { icon: <TrendingUp size={20} />, value: '20%+', label: '成本优化', desc: '智能推荐最优运输方案' },
  { icon: <Shield size={20} />, value: '99.9%', label: '风险控制', desc: '全程货物追踪实时预警' },
  { icon: <Sparkles size={20} />, value: '100%', label: '合规保障', desc: 'AI报关助手降低错误率' },
]

export default function PlatformFeatures() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlay || !inView) return
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % features.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [isAutoPlay, inView])

  const handlePrev = () => {
    setIsAutoPlay(false)
    setCurrentIndex(prev => (prev - 1 + features.length) % features.length)
  }

  const handleNext = () => {
    setIsAutoPlay(false)
    setCurrentIndex(prev => (prev + 1) % features.length)
  }

  const currentFeature = features[currentIndex]

  return (
    <section id="platform-features" className="platform-features section-lg" ref={ref}>
      <div className="platform-features__bg" />

      <div className="container-wide">
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">智能化功能</span>
          <h2 className="section-title">
            <span className="gradient-text">AI赋能</span>物流全流程
          </h2>
          <p className="section-subtitle">
            运价查询、船期查询、货物追踪、AI报关助手等智能化工具，让每一次货运都高效、透明、可控
          </p>
        </motion.div>

        {/* Core Values Bar */}
        <motion.div
          className="platform-features__values"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {coreValues.map((item, i) => (
            <div key={i} className="platform-features__value-item">
              <div className="platform-features__value-icon">{item.icon}</div>
              <div className="platform-features__value-content">
                <span className="platform-features__value-num">{item.value}</span>
                <span className="platform-features__value-label">{item.label}</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Carousel Container */}
        <motion.div
          className="platform-features__carousel"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Navigation Arrows */}
          <button 
            className="platform-features__nav platform-features__nav--prev"
            onClick={handlePrev}
            aria-label="上一个"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Card Container */}
          <div className="platform-features__carousel-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentFeature?.id}
                className="platform-features__carousel-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ '--feature-color': currentFeature?.color } as React.CSSProperties}
              >
                <div className="platform-features__carousel-content">
                  {/* Left: Icon & Title */}
                  <div className="platform-features__carousel-left">
                    <div className="platform-features__carousel-icon">
                      {currentFeature?.icon}
                    </div>
                    <h3 className="platform-features__carousel-title">{currentFeature?.title}</h3>
                    <p className="platform-features__carousel-desc">{currentFeature?.description}</p>
                    <div className="platform-features__carousel-action">
                      <span>了解更多</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>

                  {/* Right: Highlights */}
                  <div className="platform-features__carousel-right">
                    <div className="platform-features__carousel-highlights">
                      {currentFeature?.highlights.map((h, i) => (
                        <motion.div
                          key={i}
                          className="platform-features__highlight-item"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 + 0.2 }}
                        >
                          <div className="platform-features__highlight-dot" />
                          <span>{h}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative gradient */}
                <div className="platform-features__carousel-gradient" />
              </motion.div>
            </AnimatePresence>
          </div>

          <button 
            className="platform-features__nav platform-features__nav--next"
            onClick={handleNext}
            aria-label="下一个"
          >
            <ChevronRight size={24} />
          </button>
        </motion.div>

        {/* Indicators */}
        <div className="platform-features__indicators">
          {features.map((_, i) => (
            <button
              key={i}
              className={`platform-features__indicator ${i === currentIndex ? 'platform-features__indicator--active' : ''}`}
              onClick={() => {
                setIsAutoPlay(false)
                setCurrentIndex(i)
              }}
              aria-label={`跳转到第${i + 1}项`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="platform-features__progress">
          <motion.div
            className="platform-features__progress-bar"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentIndex + 1) / features.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </section>
  )
}
