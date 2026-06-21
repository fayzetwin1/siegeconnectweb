import { useLanguage } from '../LanguageContext';
import { useTheme } from '../ThemeContext';
import { Sun, Moon } from 'lucide-react';
import './Header.css';

const TelegramIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const Header = () => {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const toggleLanguage = () => {
    setLang(lang === 'ru' ? 'en' : 'ru');
  };

  return (
    <header className="main-header">
      <div className="header-left">
        <a href="/" className="logo-container">
          <img src="/logo.png" alt="SiegeConnect Logo" className="logo-image" />
          <span className="logo-text">siegeconnect</span>
        </a>
        <nav className="header-nav">
          <a href="#features" className="nav-item">{t.nav.features}</a>
          <a href="#ping" className="nav-item">{t.nav.network}</a>
          <a href="#pricing" className="nav-item">{t.nav.pricing}</a>
          {/* <a href="#faq" className="nav-item">{t.nav.faq}</a> */}
        </nav>
      </div>

      <div className="header-right">
        <button onClick={toggleTheme} className="mode-switcher" aria-label="Toggle theme" title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button onClick={toggleLanguage} className="lang-toggle">
          {lang === 'ru' ? 'RU' : 'EN'}
        </button>
        <a href="https://cabinet.daun.world" className="login-button">
          {t.header.login}
        </a>
        <a href="https://t.me/siegeconnectbot" target="_blank" rel="noopener noreferrer" className="telegram-button">
          <TelegramIcon size={18} />
        </a>
      </div>
    </header>
  );
};

export default Header;
