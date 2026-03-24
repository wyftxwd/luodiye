// UseCases - 多式联运 + 跨境电商综合服务
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Ship, TrainFront, ArrowRight } from 'lucide-react'
import './UseCases.css'

interface MultimodalItem {
  title: string
  description: string
  ports?: string[]
  networks?: string[]
}

interface EcommerceStep {
  step: number
  title: string
  description: string
}

interface EcommerceData {
  title: string
  steps: EcommerceStep[]
}

interface UseCasesProps {
  multimodal: MultimodalItem[]
  ecommerce: EcommerceData
}

export default function UseCases({ multimodal, ecommerce }: UseCasesProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="services section-lg" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">增值服务</span>
          <h2 className="section-title">
            <span className="gradient-text">多式联运</span>与跨境电商
          </h2>
          <p className="section-subtitle">
            内河联运、海铁联运降本增效，跨境电商综合服务一站式闭环
          </p>
        </motion.div>

        <div className="services__layout">
          {/* Left: 多式联运 */}
          <motion.div
            className="services__multimodal"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {multimodal.map((item, i) => (
              <div key={i} className="services__modal-card">
                <div className="services__modal-num">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="services__modal-icon">
                  {i === 0 ? <Ship size={22} /> : <TrainFront size={22} />}
                </div>
                <h3 className="services__modal-title">{item.title}</h3>
                {item.ports && (
                  <div className="services__modal-tags">
                    {item.ports.map((port, j) => (
                      <span key={j} className="services__modal-tag">{port}</span>
                    ))}
                  </div>
                )}
                {item.networks && (
                  <div className="services__modal-tags">
                    {item.networks.map((net, j) => (
                      <span key={j} className="services__modal-tag">{net}</span>
                    ))}
                  </div>
                )}
                <p className="services__modal-desc">{item.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Right: 跨境电商综合服务 */}
          <motion.div
            className="services__ecommerce"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="services__ecom-header">
              <h3 className="services__ecom-title">{ecommerce.title}</h3>
              <p className="services__ecom-subtitle">6步闭环服务流程</p>
            </div>
            <div className="services__steps">
              {ecommerce.steps.map((step, i) => (
                <motion.div
                  key={step.step}
                  className="services__step"
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                >
                  <div className="services__step-num">
                    <span>{String(step.step).padStart(2, '0')}</span>
                  </div>
                  <div className="services__step-content">
                    <h4 className="services__step-title">{step.title}</h4>
                    <p className="services__step-desc">{step.description}</p>
                  </div>
                  {i < ecommerce.steps.length - 1 && (
                    <ArrowRight size={14} className="services__step-arrow" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
