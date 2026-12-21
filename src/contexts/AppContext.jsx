import { useEffect, useRef, useState } from 'react';
import { AppContext } from './useApp';

export const AppProvider = ({ children }) => {
  const [booted, setBooted] = useState(true);
  const [nebulaOpen, setNebulaOpen] = useState(false);
  const [nebulaMessage, setNebulaMessage] = useState('');
  const [activeSection, setActiveSection] = useState('hero');
  const [lowPowerMode, setLowPowerMode] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const nebulaTimer = useRef(null);

  const triggerNebula = (message) => {
    if (nebulaTimer.current) clearTimeout(nebulaTimer.current);
    setNebulaMessage(message);
    setNebulaOpen(true);
    nebulaTimer.current = setTimeout(() => setNebulaOpen(false), 5000);
  };

  const toggleLowPower = () => {
    setLowPowerMode(prev => {
      const next = !prev;
      triggerNebula(next ? 'Reduced motion enabled for better performance.' : 'Full visual effects enabled.');
      return next;
    });
  };

  useEffect(() => () => {
    if (nebulaTimer.current) clearTimeout(nebulaTimer.current);
  }, []);

  return (
    <AppContext.Provider value={{ booted, setBooted, nebulaOpen, setNebulaOpen, nebulaMessage, triggerNebula, activeSection, setActiveSection, lowPowerMode, toggleLowPower }}>
      {children}
    </AppContext.Provider>
  );
};

