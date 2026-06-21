import { useLanguage } from '../LanguageContext';
import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="main-footer">
      <div className="footer-top-grid">
        <div className="footer-brand">
          <div className="logo-container">
            <img src="/logo.png" alt="SiegeConnect Logo" className="logo-image" />
            <span className="logo-text">siegeconnect</span>
          </div>
          <p className="footer-desc">
            {t.footer.desc}
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="link-group">
            <h4 className="group-title">{lang === 'ru' ? 'Навигация' : 'Resources'}</h4>
            <a href="#features">{t.nav.features}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#ping">{t.nav.network}</a>
            {/* <a href="#faq">{t.nav.faq}</a> */}
            <a href="#">{lang === 'ru' ? 'Контакты' : 'Contact Us'} <ArrowUpRight size={14} className="external-icon" /></a>
          </div>

          <div className="link-group">
            <h4 className="group-title">{lang === 'ru' ? 'Правовая информация' : 'Legal'}</h4>
            <a href="#/legal">{lang === 'ru' ? 'Пользовательское соглашение' : 'Terms of Service'}</a>
            <a href="#/legal">{lang === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy'}</a>
            <a href="https://t.me/siegeconnectbot" target="_blank" rel="noopener noreferrer">{lang === 'ru' ? 'Telegram Бот' : 'Telegram Bot'} <ArrowUpRight size={14} className="external-icon" /></a>
            <a href="https://t.me/siegenetwork" target="_blank" rel="noopener noreferrer">{lang === 'ru' ? 'Telegram Канал' : 'Telegram Channel'} <ArrowUpRight size={14} className="external-icon" /></a>
            <a href="https://t.me/siegeconnect" target="_blank" rel="noopener noreferrer">{lang === 'ru' ? 'Telegram Чат' : 'Telegram Chat'} <ArrowUpRight size={14} className="external-icon" /></a>
          </div>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-copyright">
        <p>
          &copy; 2023 - {new Date().getFullYear()} Created by{' '}
          <a href="https://fayzetw.in" target="_blank" rel="noopener noreferrer" className="copyright-link">fayzetwin</a>. All rights reserved.
        </p>
      </div>

      <div className="footer-watermark">
        siegeconnect
      </div>
    </footer>
  );
};

export default Footer;
