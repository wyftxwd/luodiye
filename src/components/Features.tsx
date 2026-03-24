import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Anchor, Ship, Globe, Navigation, MapPin, ArrowRight, Check } from 'lucide-react'
import './Features.css'

interface ShippingRoute {
  id: string
  name: string
  ports: string[]
  advantages: string[]
}

interface FeaturesProps {
  routes: ShippingRoute[]
}

const routeIcons: Record<string, React.ReactNode> = {
  'india-pakistan': <Anchor size={22} />,
  'southeast-asia': <Ship size={22} />,
  'latin-america': <Globe size={22} />,
  'usa': <Navigation size={22} />,
  'europe': <MapPin size={22} />,
}

const routeColors: Record<string, string> = {
  'india-pakistan': '#0ea5e9',
  'southeast-asia': '#14b8a6',
  'latin-america': '#f59e0b',
  'usa': '#3b82f6',
  'europe': '#8b5cf6',
}

export default function Features({ routes }: FeaturesProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = routes[activeIdx]
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="routes" className="features section-lg" ref={ref}>
      <div className="container-wide">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">核心航线</span>
          <h2 className="section-title">
            覆盖全球的<span className="gradient-text">海运网络</span>
          </h2>
          <p className="section-subtitle">
            五大核心航线覆盖印巴、东南亚、中南美、美国、欧洲，提供全方位的运力资源与优势服务
          </p>
        </motion.div>

        <motion.div
          className="features__layout"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Tab navigation */}
          <div className="features__tabs">
            {routes.map((route, i) => (
              <button
                key={route.id}
                className={`features__tab ${i === activeIdx ? 'features__tab--active' : ''}`}
                onClick={() => setActiveIdx(i)}
                style={{ '--route-color': routeColors[route.id] } as React.CSSProperties}
              >
                <span className="features__tab-icon">{routeIcons[route.id]}</span>
                <span className="features__tab-text">
                  <span className="features__tab-title">{route.name}</span>
                  <span className="features__tab-subtitle">{route.ports.length} 个优势港口/联盟</span>
                </span>
                {i === activeIdx && <ArrowRight size={16} className="features__tab-arrow" />}
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="features__detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div className="features__detail-header">
                <div className="features__detail-icon" style={{ background: `linear-gradient(135deg, ${routeColors[active.id]}, ${routeColors[active.id]}dd)` }}>
                  {routeIcons[active.id]}
                </div>
                <div>
                  <h3 className="features__detail-title">{active.name}</h3>
                  <p className="features__detail-subtitle">海运航线头程优势港口</p>
                </div>
              </div>

              <div className="features__detail-sections">
                <div className="features__detail-section">
                  <h4 className="features__detail-section-title">优势港口</h4>
                  <ul className="features__detail-list">
                    {active.ports.map((port, i) => (
                      <motion.li
                        key={port}
                        className="features__detail-item"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <MapPin size={14} className="features__port-icon" />
                        {port}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="features__detail-section">
                  <h4 className="features__detail-section-title">航线优势</h4>
                  <ul className="features__detail-list">
                    {active.advantages.map((adv, i) => (
                      <motion.li
                        key={adv}
                        className="features__detail-item features__detail-item--advantage"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                      >
                        <Check size={16} className="features__check-icon" />
                        {adv}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
