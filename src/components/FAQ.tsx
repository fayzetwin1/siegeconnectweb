import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import './FAQ.css';

const FAQ = () => {
  const { lang, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    if (openIndex === idx) setOpenIndex(null);
    else setOpenIndex(idx);
  };

  const faqs = lang === 'ru' ? [
    {
      question: 'Как Siege Connect обходит блокировки?',
      answer: 'Мы используем современные протоколы обфускации, которые маскируют VPN-трафик под обычный веб-трафик (HTTPS), делая невозможным его блокировку системами DPI.'
    },
    {
      question: 'Повлияет ли это на пинг в играх?',
      answer: 'Наш алгоритм автоматически подбирает оптимальный маршрут с наименьшей задержкой. Зачастую пользователи сообщают даже об улучшении пинга за счет обхода загруженных узлов провайдера.'
    },
    {
      question: 'Ведутся ли логи активности?',
      answer: 'Абсолютно нет. Наши серверы работают исключительно в оперативной памяти (RAM). При каждой перезагрузке все данные безвозвратно уничтожаются.'
    },
    {
      question: 'Могу ли я использовать один аккаунт на нескольких устройствах?',
      answer: 'Тариф Standard позволяет подключить 1 устройство. Тариф Unlimited дает возможность подключать неограниченное количество устройств одновременно.'
    }
  ] : [
    {
      question: 'How does Siege Connect bypass blocks?',
      answer: 'We use state-of-the-art obfuscation protocols (including customized WireGuard setups) that mask your VPN traffic as regular HTTPS web traffic, making it impossible for deep packet inspection to block.'
    },
    {
      question: 'Does this affect my gaming latency (ping)?',
      answer: 'Our proprietary routing engine automatically selects the lowest-latency path to game servers. In many cases, users report improved ping due to bypassing congested ISP routing.'
    },
    {
      question: 'Are there any logs kept?',
      answer: 'Absolutely not. Our servers run entirely on volatile RAM. Every time a server reboots, all data is permanently destroyed. We physically cannot log your traffic.'
    },
    {
      question: 'Can I use one account on multiple devices?',
      answer: 'The Standard plan allows 1 device connection at a time. The Unlimited plan allows simultaneous connections on all your devices (PC, mobile, tablet).'
    }
  ];

  return (
    <section className="faq-section" id="faq">
      <div className="faq-header">
        <h2 className="section-title">{t.faq.title}</h2>
      </div>

      <div className="faq-list">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <motion.div 
              key={idx} 
              className={`faq-item ${isOpen ? 'open' : ''}`}
              onClick={() => toggle(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <div className="faq-question-container">
                <h3 className="faq-question">{faq.question}</h3>
                <motion.div 
                  animate={{ rotate: isOpen ? 180 : 0 }} 
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ display: 'flex', alignItems: 'center' }}
                >
                  <ChevronDown size={20} className="faq-icon" />
                </motion.div>
              </div>
              <AnimatePresence>
                {isOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="faq-answer">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
