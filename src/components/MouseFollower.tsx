import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export default function MouseFollower() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for the follower
  const springConfig = { damping: 20, stiffness: 200 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
      
      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, input, textarea');
      setIsHovering(!!isInteractive);
    };

    // Theme detection
    const checkTheme = () => {
      setIsLightMode(!document.documentElement.classList.contains('dark'));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, [mouseX, mouseY, isVisible]);

  const accentColor = isLightMode ? '#ec4899' : '#a855f7'; // Pink vs Purple
  const secondaryColor = isLightMode ? '#db2777' : '#7e22ce';

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Main Glowing Star - Theme Aware Gradient with Intense Neon Glow */}
      <motion.div
        className="absolute top-0 left-0 w-8 h-8"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.4 : 1,
          background: `radial-gradient(circle, #ffffff 10%, ${accentColor} 70%, ${secondaryColor} 100%)`,
          boxShadow: `0 0 30px ${accentColor}, 0 0 60px ${accentColor}, 0 0 90px ${accentColor}`,
          clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        }}
        animate={{
          rotate: [0, 360],
          scale: isHovering ? [1.4, 1.5, 1.4] : [1, 1.05, 1],
        }}
        transition={{
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          scale: { duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
        }}
      />

      {/* Subtle Hollow Border */}
      <motion.div
        className="absolute top-0 left-0 w-12 h-12 border shadow-[0_0_30px_rgba(168,85,247,0.1)]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 0.3 : 0,
          scale: isHovering ? 1.6 : 1.1,
          borderColor: `${accentColor}33`,
          clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        }}
        animate={{
          rotate: [360, 0],
        }}
        transition={{
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
        }}
      />
      
      {/* Magic Wand Trail / Sparkles */}
      {isVisible && [...Array(12)].map((_, i) => (
        <MagicSparkle 
          key={i} 
          mouseX={mouseX} 
          mouseY={mouseY} 
          index={i}
          color={accentColor}
        />
      ))}

      {/* Large Ambient Glow */}
      <motion.div 
        className="absolute top-0 left-0 w-96 h-96 blur-[100px] rounded-full"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 0.4 : 0,
          backgroundColor: `${accentColor}1a`,
        }}
      />
    </div>
  );
}

function MagicSparkle({ mouseX, mouseY, index, color }: any) {
  const [randomOffset] = useState({
    x: (Math.random() - 0.5) * 60,
    y: (Math.random() - 0.5) * 60
  });

  // Different spring configs for each sparkle to create a trail
  const springConfig = { 
    damping: 10 + index * 2, 
    stiffness: 80 - index * 5,
    mass: 0.5 + index * 0.1
  };
  
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  return (
    <motion.div
      className="absolute top-0 left-0 w-1 h-1 rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: `calc(-50% + ${randomOffset.x}px)`,
        translateY: `calc(-50% + ${randomOffset.y}px)`,
        backgroundColor: color,
        boxShadow: `0 0 10px ${color}`,
      }}
      animate={{
        scale: [0, 1.5, 0],
        opacity: [0, 1, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 1.5 + Math.random() * 1.5, // Slower animation
        repeat: Infinity,
        delay: index * 0.2,
        ease: "easeInOut"
      }}
    />
  );
}
