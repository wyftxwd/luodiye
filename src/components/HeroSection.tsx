import { motion } from 'framer-motion'
import { ArrowRight, Play, Globe, Ship, Zap, ShieldCheck, Bot, Search, Package } from 'lucide-react'
import data from '../../features-data.json'
import './HeroSection.css'

export default function HeroSection() {
  const { title, subtitle, description, cta } = data.hero

  return (
    <section id="hero" className="hero-bento">
      {/* Avant-garde subtle animated background orbs */}
      <div className="hero-bento__bg">
        <div className="hero-bento__orb hero-bento__orb--1"></div>
        <div className="hero-bento__orb hero-bento__orb--2"></div>
        <div className="hero-bento__grid-overlay"></div>
      </div>

      <div className="hero-bento__container container-wide">
        <div className="hero-bento__content-wrapper">

          {/* Left: Content */}
          <motion.div
            className="hero-bento__text-area"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="hero-bento__badge"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="hero-bento__badge-dot"></div>
              <span>全球物流供应链数智赋能工具</span>
            </motion.div>

            <h1 className="hero-bento__title">
              <span className="hero-bento__brand">{title}</span>
              <span className="hero-bento__title-gradient"> AI赋能全球</span>
            </h1>

            <p className="hero-bento__subtitle">{subtitle}</p>
            <p className="hero-bento__desc">{description}</p>

            {/* Quick Feature Tags */}
            <motion.div
              className="hero-bento__quick-features"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="hero-bento__quick-feature">
                <Search size={14} />
                <span>运价秒查</span>
              </div>
              <div className="hero-bento__quick-feature">
                <Package size={14} />
                <span>全程追踪</span>
              </div>
              <div className="hero-bento__quick-feature">
                <Bot size={14} />
                <span>AI报关</span>
              </div>
            </motion.div>

            <div className="hero-bento__actions">
              <a href="#cta" className="hero-bento__btn hero-bento__btn--primary">
                {cta.primary}
                <ArrowRight size={18} />
              </a>
              <a href="#platform-features" className="hero-bento__btn hero-bento__btn--secondary">
                <Play size={18} fill="currentColor" className="hero-bento__play-icon" />
                {cta.secondary}
              </a>
            </div>

            <div className="hero-bento__trust">
              <span className="hero-bento__trust-text">受到3000+企业客户信赖</span>
              <div className="hero-bento__trust-avatars">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={`hero-bento__avatar hero-bento__avatar--${i}`}></div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Bento Grid Visualization */}
          <motion.div
            className="hero-bento__visuals"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-bento__grid">

              <motion.div className="bento-card bento-card--large glass-card" whileHover={{ y: -5 }}>
                <div className="bento-card__header">
                  <Globe className="bento-card__icon" />
                  <span className="bento-card__label">全球覆盖网络</span>
                </div>
                <div className="bento-card__value">200+</div>
                <div className="bento-card__subtext">服务国家与地区，航线图实时更新</div>
                <div className="bento-card__decorative-chart">
                  <div className="bar bar-1"></div>
                  <div className="bar bar-2"></div>
                  <div className="bar bar-3"></div>
                  <div className="bar bar-4"></div>
                  <div className="bar bar-5"></div>
                </div>
              </motion.div>

              <motion.div className="bento-card bento-card--medium glass-card" whileHover={{ y: -5 }}>
                <div className="bento-card__header">
                  <Zap className="bento-card__icon bento-card__icon--accent" />
                  <span className="bento-card__label">效率提升</span>
                </div>
                <div className="bento-card__value">70%</div>
                <div className="bento-card__subtext">效率提升，运价查询秒级响应</div>
              </motion.div>

              <motion.div className="bento-card bento-card--medium glass-card" whileHover={{ y: -5 }}>
                <div className="bento-card__header">
                  <Bot className="bento-card__icon bento-card__icon--purple" />
                  <span className="bento-card__label">AI报关助手</span>
                </div>
                <div className="bento-card__value">95%</div>
                <div className="bento-card__subtext">HS编码匹配精准度</div>
              </motion.div>

              <motion.div className="bento-card bento-card--wide glass-card" whileHover={{ y: -5 }}>
                <div className="bento-card__header">
                  <ShieldCheck className="bento-card__icon bento-card__icon--green" />
                  <span className="bento-card__label">系统高可用保障</span>
                </div>
                <div className="bento-card__value-row">
                  <span className="bento-card__value">99.9%</span>
                  <div className="bento-card__status-indicator">
                    <span className="status-dot"></span>
                    系统运行正常
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
