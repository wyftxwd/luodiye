import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Ship, Globe, Anchor, TrendingUp, CheckCircle2, Zap } from 'lucide-react'
import './Statistics.css'

interface StatisticsProps {
  items: Array<{
    value: string
    label: string
    icon: string
  }>
}

const iconMap: Record<number, React.ReactNode> = {
  0: <Ship size={22} />,
  1: <Globe size={22} />,
  2: <Anchor size={22} />,
  3: <TrendingUp size={22} />,
  4: <CheckCircle2 size={22} />,
  5: <Zap size={22} />,
}

function AnimatedNumber({ value, inView }: { value: string; inView: boolean }) {
  const [display, setDisplay] = useState('0')
  const numericMatch = value.match(/^([<>]?)(\d+\.?\d*)(.*)$/)

  useEffect(() => {
    if (!inView || !numericMatch) {
      setDisplay(value)
      return
    }

    const prefix = numericMatch[1]
    const target = parseFloat(numericMatch[2])
    const suffix = numericMatch[3]
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(target, increment * step)

      if (Number.isInteger(target)) {
        setDisplay(`${prefix}${Math.round(current)}${suffix}`)
      } else {
        setDisplay(`${prefix}${current.toFixed(1)}${suffix}`)
      }

      if (step >= steps) {
        setDisplay(`${prefix}${target}${suffix}`)
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inView, value])

  return <span>{display}</span>
}

export default function Statistics({ items }: StatisticsProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="statistics" ref={ref}>
      <div className="statistics__bg" />
      <div className="container-wide">
        <div className="statistics__grid">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="statistics__item"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="statistics__icon">{iconMap[i]}</div>
              <div className="statistics__value">
                <AnimatedNumber value={item.value} inView={inView} />
              </div>
              <div className="statistics__label">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
