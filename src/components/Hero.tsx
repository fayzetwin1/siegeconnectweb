import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import './Hero.css';

const Hero = () => {
  const { t } = useLanguage();
  
  // Interactive Overdrive: Mouse tracking glow
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(40);
  
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const [bgPosition, setBgPosition] = useState('50% 40%');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    return springX.onChange((v) => {
      setBgPosition(`${v}% ${springY.get()}%`);
    });
  }, [springX, springY]);

  return (
    <section className="hero-section">
      <div 
        className="hero-burst"
        style={{
          backgroundImage: `radial-gradient(ellipse at ${bgPosition}, rgba(255, 26, 64, 0.08) 0%, rgba(255, 26, 64, 0.01) 50%, transparent 80%)`
        }}
      >
      </div>

      <div className="hero-content">
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {t.hero.title} <br className="mobile-break" />
          <span className="hero-title-highlight">{t.hero.title2}</span>
        </motion.h1>

        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.a 
            href="https://panel.siegeconnect.com" 
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t.hero.btnPrimary} <ArrowRight size={18} className="btn-arrow" />
          </motion.a>
          <motion.a 
            href="#pricing" 
            className="btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t.hero.btnSecondary}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
