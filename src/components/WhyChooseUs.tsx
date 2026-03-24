import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Plane, MapPin, Users } from 'lucide-react'
import './WhyChooseUs.css'

interface AirFreightData {
  title: string
  subtitle: string
  description: string
  routes: string[]
  carriers: Array<{ name: string; code: string }>
}

interface WhyChooseUsProps {
  airFreight: AirFreightData
}

export default function WhyChooseUs({ airFreight }: WhyChooseUsProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="air-freight" className="air-freight section-lg" ref={ref}>
      <div className="air-freight__bg" />
      <div className="container">
        <motion.div
          className="air-freight__content"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Header */}
          <div className="air-freight__header">
            <span className="air-freight__label">
              <Plane size={14} />
              空运服务
            </span>
            <h2 className="air-freight__title">{airFreight.subtitle}</h2>
            <p className="air-freight__desc">{airFreight.description}</p>
          </div>

          {/* Info Grid */}
          <div className="air-freight__grid">
            {/* Routes Card */}
            <motion.div
              className="air-freight__card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="air-freight__card-icon">
                <MapPin size={22} />
              </div>
              <h3 className="air-freight__card-title">服务航线</h3>
              <div className="air-freight__routes">
                {airFreight.routes.map((route, i) => (
                  <span key={i} className="air-freight__route-tag">{route}</span>
                ))}
              </div>
            </motion.div>

            {/* Carriers Card */}
            <motion.div
              className="air-freight__card air-freight__card--wide"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <div className="air-freight__card-icon">
                <Users size={22} />
              </div>
              <h3 className="air-freight__card-title">长期合作伙伴</h3>
              <div className="air-freight__carriers">
                {airFreight.carriers.map((carrier, i) => (
                  <div key={i} className="air-freight__carrier">
                    <span className="air-freight__carrier-code">{carrier.code}</span>
                    <span className="air-freight__carrier-name">{carrier.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
