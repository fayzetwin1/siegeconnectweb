import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import './Pricing.css';

const Pricing = () => {
  const { lang, t } = useLanguage();

  const plans = [
    {
      name: lang === 'ru' ? 'Стандартный' : 'Standard',
      price: '100 ₽',
      period: lang === 'ru' ? ' / 30 дней' : ' / 30 days',
      description: lang === 'ru' ? 'Базовый тарифный план' : 'Basic tariff plan',
      features: lang === 'ru' ? [
        'Трафик: Безлимит',
        'Устройств: 5'
      ] : [
        'Traffic: Unlimited',
        'Devices: 5'
      ],
      isPopular: false
    }
  ];

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-header">
        <h2 className="section-title">
          {t.pricing.title.split(' ')[0]} <span className="heading-italic">{t.pricing.title.split(' ').slice(1).join(' ')}</span>
        </h2>
        <p className="section-subtitle">{t.pricing.subtitle}</p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, idx) => (
          <motion.div 
            key={idx} 
            className={`glass-card pricing-card ${plan.isPopular ? 'popular' : ''}`}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
          >
            {plan.isPopular && <div className="popular-badge">{lang === 'ru' ? 'Хит продаж' : 'Most Popular'}</div>}
            
            <div className="plan-name">{plan.name}</div>
            <div className="plan-price-container">
              <span className="plan-price">{plan.price}</span>
              <span className="plan-period">{plan.period}</span>
            </div>
            <p className="plan-desc">{plan.description}</p>
            
            <motion.a 
              href="https://cabinet.daun.world"
              className={`btn-primary plan-btn ${!plan.isPopular ? 'secondary-variant' : ''}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {lang === 'ru' ? 'Выбрать тариф' : 'Get Started'}
            </motion.a>
            
            <div className="plan-features">
              {plan.features.map((feat, fidx) => (
                <div key={fidx} className="plan-feature">
                  <Check size={16} className="text-accent" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
