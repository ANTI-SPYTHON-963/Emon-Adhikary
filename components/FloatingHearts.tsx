
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const FloatingHearts: React.FC = () => {
  const hearts = useMemo(() => Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 15 + 10,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 15 + 15,
    delay: Math.random() * 10,
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '110vh', opacity: 0 }}
          animate={{ 
            y: '-20vh', 
            opacity: [0, 0.3, 0.3, 0],
            x: [0, Math.random() * 100 - 50, 0]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut"
          }}
          className="absolute text-pink-500/10 blur-[1px]"
          style={{ left: heart.left, fontSize: heart.size }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
