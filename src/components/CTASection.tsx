import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { UserPlus, Building2, Sparkles, ArrowRight } from 'lucide-react'
import './CTASection.css'

interface CTASectionProps {
  cta: {
    title: string
    steps: Array<{
      step: number
      title: string
      description: string
    }>
  }
}

const stepIcons = [
  <UserPlus size={28} />,
  <Building2 size={28} />,
  <Sparkles size={28} />,
]

export default function CTASection({ cta }: CTASectionProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cta" className="cta-section" ref={ref}>
      <div className="cta-section__bg" />
      <div className="container">
        <motion.div
          className="cta-section__content"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="cta-section__title">{cta.title}</h2>

          <div className="cta-section__steps">
            {cta.steps.map((step, i) => (
              <motion.div
                key={step.step}
                className="cta-section__step"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              >
                <div className="cta-section__step-icon">{stepIcons[i]}</div>
                <div className="cta-section__step-num">
                  <span>{String(step.step).padStart(2, '0')}</span>
                </div>
                <h3 className="cta-section__step-title">{step.title}</h3>
                <p className="cta-section__step-desc">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="cta-section__action"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <a href="#" className="cta-section__btn">
              立即开始
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
