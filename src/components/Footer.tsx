import { Phone, Clock, Mail, MapPin } from 'lucide-react'
import './Footer.css'

interface FooterProps {
  contact: {
    hotline: string
    workingHours: string
    email: string
    address: string
  }
  tagline: string
  slogan: string
}

export default function Footer({ contact, tagline, slogan }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="footer" className="footer">
      <div className="container-wide">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/logo.png" alt="Bluefish Logo" className="footer__logo-img" />
              <span className="footer__logo-text">蓝鳛Bluefish</span>
            </div>
            <p className="footer__tagline">{tagline}</p>
            <p className="footer__slogan">{slogan}</p>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">联系我们</h4>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <Phone size={16} />
                {contact.hotline}
              </li>
              <li className="footer__contact-item">
                <Clock size={16} />
                {contact.workingHours}
              </li>
              <li className="footer__contact-item">
                <Mail size={16} />
                {contact.email}
              </li>
              <li className="footer__contact-item">
                <MapPin size={16} />
                {contact.address}
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">快速链接</h4>
            <ul className="footer__links">
              <li><a href="#hero" className="footer__link">首页</a></li>
              <li><a href="#platform-features" className="footer__link">功能模块</a></li>
              <li><a href="#services" className="footer__link">应用场景</a></li>
              <li><a href="#cta" className="footer__link">免费注册</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} 蓝鳛Bluefish. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
