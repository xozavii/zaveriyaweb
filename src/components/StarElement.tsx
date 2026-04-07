import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

interface StarElementProps {
  key?: string | number;
  size?: number;
  className?: string;
  delay?: number;
  hoverDelay?: number;
  rotate?: boolean;
  isExternalHover?: boolean;
}

export default function StarElement({ size = 100, className = "", delay = 0, hoverDelay = 0, rotate = true, isExternalHover = false }: StarElementProps) {
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsLightMode(!document.documentElement.classList.contains('dark'));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const accentColor = isLightMode ? '#ec4899' : '#a855f7'; // Pink vs Purple
  const secondaryColor = isLightMode ? '#db2777' : '#7e22ce';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isExternalHover ? { scale: 1.1, opacity: 1 } : { opacity: 1, scale: 1 }}
      whileHover={{ 
        scale: 1.1,
        transition: { duration: 0.3 }
      }}
      transition={{ duration: 1, delay }}
      className={`relative cursor-pointer ${className}`}
      style={{ width: size, height: size }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10"
        animate={rotate ? { rotate: 360 } : {}}
        transition={rotate ? { duration: 20, repeat: Infinity, ease: "linear" } : {}}
      >
        <defs>
          <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor={accentColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
          <filter id="liquidGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* The Star Shape - Inspired by the image */}
        <motion.path
          d="M50 5L61 35H98L68 57L79 91L50 70L21 91L32 57L2 35H39L50 5Z"
          stroke="url(#starGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#liquidGlow)"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={isExternalHover ? { 
            pathLength: [0, 1], 
            opacity: 1,
            strokeWidth: [1.5, 2.5, 1.5]
          } : { 
            pathLength: 1, 
            opacity: 0.2,
            strokeWidth: 1.5
          }}
          transition={isExternalHover ? { 
            pathLength: { duration: 1.5, ease: "easeInOut", delay: hoverDelay },
            opacity: { duration: 0.3, delay: hoverDelay },
            strokeWidth: { duration: 2, repeat: Infinity, delay: hoverDelay }
          } : { duration: 2, delay: delay + 0.5 }}
        />
        
        {/* Tracing Glow Effect */}
        <AnimatePresence>
          {isExternalHover && (
            <motion.path
              d="M50 5L61 35H98L68 57L79 91L50 70L21 91L32 57L2 35H39L50 5Z"
              stroke={accentColor}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0, filter: "blur(4px)" }}
              animate={{ pathLength: 1, opacity: [0, 0.8, 0] }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "linear",
                delay: hoverDelay
              }}
              className="pointer-events-none"
            />
          )}
        </AnimatePresence>
        
        {/* Inner Liquid Effect */}
        <motion.path
          d="M50 20L56 38H78L60 51L67 72L50 59L33 72L40 51L22 38H44L50 20Z"
          fill="url(#starGradient)"
          fillOpacity="0.2"
          animate={{ 
            fillOpacity: [0.1, 0.3, 0.1],
            scale: [0.95, 1.05, 0.95]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>
    </motion.div>
  );
}
