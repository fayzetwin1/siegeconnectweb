import { useState, useEffect } from 'react';
import { Activity, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import './PingChecker.css';

interface Node {
  id: string;
  name: string;
  flag: string;
  latency: number | null;
  status: 'idle' | 'testing' | 'done';
}

const initialNodes: Node[] = [
  { id: '1', name: 'Frankfurt, DE', flag: '🇩🇪', latency: null, status: 'idle' },
  { id: '2', name: 'Amsterdam, NL', flag: '🇳🇱', latency: null, status: 'idle' },
  { id: '3', name: 'Helsinki, FI', flag: '🇫🇮', latency: null, status: 'idle' },
  { id: '4', name: 'London, UK', flag: '🇬🇧', latency: null, status: 'idle' },
  { id: '5', name: 'Sofia, BG', flag: '🇧🇬', latency: null, status: 'idle' },
  { id: '6', name: 'Astana, KZ', flag: '🇰🇿', latency: null, status: 'idle' },
  { id: '7', name: 'Minsk, BY', flag: '🇧🇾', latency: null, status: 'idle' },
  { id: '8', name: 'Tokyo, JP', flag: '🇯🇵', latency: null, status: 'idle' },
];

// Overdrive: Hacker-style number scrambler component
const ScramblingNumber = () => {
  const [num, setNum] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setNum(Math.floor(Math.random() * 900) + 10);
    }, 40);
    return () => clearInterval(interval);
  }, []);
  
  return <span className="scramble-text">{num} ms</span>;
};

const PingChecker = () => {
  const { t } = useLanguage();
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [isTestingAll, setIsTestingAll] = useState(false);

  const testNode = (id: string) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, status: 'testing' } : n));
    
    // Overdrive: Faster simulation
    setTimeout(() => {
      setNodes(prev => prev.map(n => {
        if (n.id === id) {
          const fakeLatency = Math.floor(Math.random() * 60) + 20; 
          return { ...n, status: 'done', latency: fakeLatency };
        }
        return n;
      }));
    }, 400 + Math.random() * 600);
  };

  const testAll = () => {
    setIsTestingAll(true);
    // Overdrive: intense cascade
    nodes.forEach((node, index) => {
      setTimeout(() => {
        testNode(node.id);
      }, index * 40);
    });
    
    setTimeout(() => {
      setIsTestingAll(false);
    }, nodes.length * 40 + 1200);
  };

  return (
    <section className="ping-section" id="ping">
      <div className="ping-header">
        <h2 className="section-title">
          {t.ping.title.split(' ')[0]} <span className="heading-italic">{t.ping.title.split(' ').slice(1).join(' ')}</span>
        </h2>
        <p className="section-subtitle">{t.ping.subtitle}</p>
      </div>

      <motion.div 
        className="glass-card ping-card"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="ping-card-header">
          <div className="ping-card-title">
            <Activity size={20} className="text-accent" />
            <span>{t.ping.available}</span>
          </div>
          <button 
            className="btn-secondary btn-sm" 
            onClick={testAll}
            disabled={isTestingAll}
          >
            {isTestingAll ? t.ping.btnTesting : t.ping.btnTestAll}
          </button>
        </div>

        <div className="node-list">
          {nodes.map(node => (
            <div key={node.id} className="node-item">
              <div className="node-info">
                <span className="node-flag">{node.flag}</span>
                <span className="node-name">{node.name}</span>
              </div>
              
              <div className="node-action">
                {node.status === 'idle' && (
                  <motion.button 
                    className="ping-btn" 
                    onClick={() => testNode(node.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {t.ping.btnTestPing}
                  </motion.button>
                )}
                
                {node.status === 'testing' && (
                  <div className="ping-result" style={{ background: 'transparent', color: 'var(--ink-secondary)' }}>
                    <ScramblingNumber />
                  </div>
                )}

                {node.status === 'done' && (
                  <motion.div 
                    className="ping-result"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    <CheckCircle size={14} className="success-icon" />
                    <span>{node.latency} ms</span>
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default PingChecker;
