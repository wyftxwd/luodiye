import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Ship, Truck, Package } from 'lucide-react'
import './ValueProps.css'

interface CoreBusinessItem {
  title: string
  description: string
  highlights: string[]
}

interface ValuePropsProps {
  items: CoreBusinessItem[]
}

const iconMap: Record<number, React.ReactNode> = {
  0: <Ship size={28} />,
  1: <Truck size={28} />,
  2: <Package size={28} />,
}

const accentColors = [
  { gradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)', bg: 'rgba(14, 165, 233, 0.08)', border: 'rgba(14, 165, 233, 0.15)' },
  { gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', bg: 'rgba(139, 92, 246, 0.08)', border: 'rgba(139, 92, 246, 0.15)' },
  { gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)', bg: 'rgba(20, 184, 166, 0.08)', border: 'rgba(20, 184, 166, 0.15)' },
]

const cardVariants: any = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ValueProps({ items }: ValuePropsProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="core-business" className="value-props section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">优势业务</span>
          <h2 className="section-title">
            全方位<span className="gradient-text">国际物流</span>服务
          </h2>
          <p className="section-subtitle">
            海运整箱拼箱、DDU/DDP全程物流、项目物流三大核心业务，为您提供灵活可靠的物流解决方案
          </p>
        </div>

        <div className="value-props__grid">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="value-props__card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{ '--accent-gradient': accentColors[i].gradient, '--accent-bg': accentColors[i].bg, '--accent-border': accentColors[i].border } as React.CSSProperties}
            >
              <div className="value-props__card-top-bar" />
              <div className="value-props__icon">{iconMap[i]}</div>
              <h3 className="value-props__title">{item.title}</h3>
              <p className="value-props__desc">{item.description}</p>
              <div className="value-props__highlights">
                {item.highlights.map((h, j) => (
                  <span key={j} className="value-props__tag">{h}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
