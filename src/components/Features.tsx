import { Shield, Globe, Lock, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import './Features.css';

const Features = () => {
  const { lang, t } = useLanguage();

  const features = lang === 'ru' ? [
    {
      icon: <Globe size={24} />,
      title: 'Широкий выбор локаций',
      description: 'Подключайтесь к серверам по всему миру. Подберем оптимальный маршрут для любых задач.'
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'Дружелюбная поддержка',
      description: 'Наша команда всегда на связи и с радостью поможет вам разобраться с любым вопросом.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Надежный обход блокировок',
      description: 'Современные протоколы обфускации позволяют обойти даже самый строгий DPI от провайдеров.'
    },
    {
      icon: <Lock size={24} />,
      title: 'Не храним логи',
      description: 'Мы физически не записываем историю вашей активности. Ваша полная анонимность гарантирована.'
    }
  ] : [
    {
      icon: <Globe size={24} />,
      title: 'Wide Choice of Locations',
      description: 'Connect to servers worldwide. We will find the optimal routing for any of your tasks.'
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'Friendly Support',
      description: 'Our team is always online and happy to help you with any questions or setup issues.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Reliable Bypass',
      description: 'Modern obfuscation protocols allow you to bypass even the strictest DPI from your ISP.'
    },
    {
      icon: <Lock size={24} />,
      title: 'Strict No-Logs',
      description: 'We physically do not record your browsing history. Your complete anonymity is guaranteed.'
    }
  ];

  return (
    <section className="features-section" id="features">
      <div className="features-header">
        <h2 className="section-title">
          {t.features.title.split(' ')[0]} <span className="heading-italic">{t.features.title.split(' ').slice(1).join(' ')}</span>
        </h2>
        <p className="section-subtitle">{t.features.subtitle}</p>
      </div>

      <div className="features-grid">
        {features.map((feat, idx) => (
          <motion.div 
            key={idx} 
            className="glass-card feature-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="feature-icon">{feat.icon}</div>
            <h3 className="feature-title">{feat.title}</h3>
            <p className="feature-desc">{feat.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
