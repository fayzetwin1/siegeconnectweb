/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext } from 'react';

export type Language = 'en' | 'ru';

export const translations = {
  en: {
    nav: { features: 'Features', network: 'Network', pricing: 'Pricing', faq: 'FAQ' },
    header: { login: 'Login to Panel' },
    hero: { 
      badge: 'New Node Locations Available', 
      title: 'Unrestricted Access.', 
      title2: 'No Compromises.', 
      subtitle: 'A reliable VPN to bypass any restrictions. Fast, stable, and requires no complex setup.', 
      btnPrimary: 'Get Started', 
      btnSecondary: 'View Pricing', 
      trust1: 'Military-grade Encryption', 
      trust2: 'Unlimited Bandwidth' 
    },
    ping: { title: 'Live Network Status', subtitle: 'Test latency to our premium nodes instantly before connecting.', btnTestAll: 'Test All Nodes', btnTesting: 'Testing...', btnTestPing: 'Test Ping', available: 'Available Locations' },
    features: { title: 'Built for the Toughest Networks', subtitle: 'Engineered specifically to bypass rigorous censorship while maintaining peak performance.' },
    pricing: { title: 'Simple, Transparent Pricing', subtitle: 'No hidden fees. Premium access to the open web.' },
    faq: { title: 'Frequently Asked Questions' },
    footer: { desc: 'A reliable VPN for the open internet. Fast, secure, and strictly no-logs.', product: 'Product', support: 'Support', legal: 'Legal' }
  },
  ru: {
    nav: { features: 'Особенности', network: 'Сеть', pricing: 'Тарифы', faq: 'FAQ' },
    header: { login: 'Войти в панель' },
    hero: { 
      badge: 'Доступны новые локации', 
      title: 'Свободный доступ.', 
      title2: 'Без компромиссов.', 
      subtitle: 'Надежный VPN для обхода любых блокировок. Работает быстро, стабильно и без сложных настроек.', 
      btnPrimary: 'Начать', 
      btnSecondary: 'Тарифы', 
      trust1: 'Военное шифрование', 
      trust2: 'Безлимитный трафик' 
    },
    ping: { title: 'Статус сети', subtitle: 'Проверьте задержку до наших премиум серверов перед подключением.', btnTestAll: 'Проверить все', btnTesting: 'Проверка...', btnTestPing: 'Пинг', available: 'Доступные локации' },
    features: { title: 'Создан для самых сложных сетей', subtitle: 'Специально разработан для обхода строгой цензуры с сохранением максимальной производительности.' },
    pricing: { title: 'Прозрачные тарифы', subtitle: 'Никаких скрытых платежей. Премиальный доступ к открытому интернету.' },
    faq: { title: 'Часто задаваемые вопросы' },
    footer: { desc: 'Надежный VPN для свободного интернета. Быстро, безопасно и без ведения логов.', product: 'Продукт', support: 'Поддержка', legal: 'Правовая информация' }
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('ru');
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
