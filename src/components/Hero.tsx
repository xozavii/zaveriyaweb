import { motion, useSpring, useMotionValue, useTransform } from 'motion/react';
import { Terminal, Cpu, Sparkles, ArrowRight, Activity, Zap, Globe, MousePointer2, Brain, Network, Database, Award, Send, Shield, Zap as ZapIcon, Github, Linkedin, Star, Trophy, ShieldCheck, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Magnetic from './Magnetic';
import TextScramble from './TextScramble';
import StarElement from './StarElement';
import DiscordIcon from './DiscordIcon';

interface HeroProps {
  isAdmin?: boolean;
}

export default function Hero({ isAdmin }: HeroProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const textX = useTransform(springX, [0, window.innerWidth], [-40, 40]);
  const textY = useTransform(springY, [0, window.innerHeight], [-40, 40]);

  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);

    const glitchInterval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 4000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(glitchInterval);
    };
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-[var(--bg-primary)] transition-colors duration-500">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent-primary)]/10 rounded-full blur-[160px] animate-pulse" />
        <div className="scanline" />
        
        {/* Star Elements in Background */}
        <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
          <StarElement className="absolute top-20 right-[10%] pointer-events-auto" size={150} delay={0.2} />
          <StarElement className="absolute bottom-40 left-[5%] pointer-events-auto" size={200} delay={0.8} />
          <StarElement className="absolute top-1/3 left-[15%] pointer-events-auto" size={80} delay={1.2} />
          <StarElement className="absolute top-1/4 right-1/4 pointer-events-auto" size={120} delay={1.5} />
          <StarElement className="absolute bottom-20 right-[15%] pointer-events-auto" size={100} delay={2} />
          <StarElement className="absolute top-[60%] left-[20%] pointer-events-auto" size={60} delay={2.5} />
        </div>

        {/* Curved Lines (Arcs) */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="curved-line w-[150%] h-[150%] -top-[25%] -left-[25%] opacity-10" 
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="curved-line w-[120%] h-[120%] top-[10%] -right-[10%] opacity-5" 
          />
        </div>

        {/* Massive Blurred Background Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
          <motion.span 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 0.15, x: 0 }}
            transition={{ duration: 2 }}
            className="blurred-text text-[25vw] leading-none -mt-20 text-[var(--text-primary)]"
          >
            NEURAL
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 0.1, x: 0 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="blurred-text text-[20vw] leading-none -mt-10 opacity-50 text-[var(--text-primary)]"
            style={{ filter: 'blur(8px)' }}
          >
            SYNAPSE
          </motion.span>
        </div>
      </div>

      {/* Editorial Vertical Text */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center space-y-12 z-20 pointer-events-none">
        <div className="vertical-text font-tech text-[10px] tracking-[0.5em] opacity-20 uppercase">
          <TextScramble text="SECTOR_ASIA_SOUTH" />
        </div>
        <StarElement size={30} rotate={true} className="pointer-events-auto" />
      </div>

      <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center space-y-12 z-20 pointer-events-none">
        <div className="vertical-text font-tech text-[10px] tracking-[0.5em] opacity-20 uppercase">
          <TextScramble text="CORE_INTERFACE" />
        </div>
        <StarElement size={30} rotate={true} className="pointer-events-auto" />
      </div>

      {/* Poster Labels & Meta Data */}
      <div className="absolute top-12 left-12 z-40 hidden md:block">
        <div className="mt-8 space-y-1">
          <div className="poster-label text-[8px] opacity-40">RE;SOURCE</div>
        </div>
      </div>

      <div className="absolute top-12 right-12 z-40 hidden md:flex items-center space-x-3">
        <div className="flex items-center space-x-1">
          <div className="w-6 h-6 bg-[var(--text-primary)] rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-[var(--bg-primary)] rounded-full" />
          </div>
          <div className="poster-label font-black text-xs tracking-tighter border border-[var(--text-primary)] px-2 py-0.5 rounded-sm text-[var(--text-primary)]">
            CORE
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 z-40 hidden md:block text-right">
        <div className="poster-label text-[8px] opacity-40">ALL IN ONE INTERFACE</div>
        <div className="poster-label font-bold text-xs mt-1 text-accent">AT: ZAVERIYA.CORE</div>
      </div>

      <div className="relative w-full h-full flex items-center justify-center">
        {/* Overlapping Poster Text */}
        <div className="relative z-20 flex flex-col items-center justify-center w-full h-full pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ x: textX, y: textY }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="flex flex-col items-center space-y-[-4vw] md:space-y-[-6vw] mt-[-5vh]"
          >
            <motion.h1 
              className={`blurred-text text-[20vw] md:text-[24vw] leading-[0.7] tracking-tighter text-white transition-all duration-150 ${glitch ? 'translate-x-4 skew-y-3' : ''}`}
              style={{ 
                opacity: 0.8, 
                WebkitTextStroke: '1px var(--accent-primary)',
                textShadow: '0 0 30px rgba(244, 114, 182, 0.3)' 
              }}
            >
              ZAVERIYA
            </motion.h1>
            
            <motion.h1 
              className={`blurred-text text-[18vw] md:text-[22vw] leading-[0.7] tracking-tighter text-white transition-all duration-150 ${glitch ? '-translate-x-4 -skew-y-3' : ''}`}
              style={{ 
                opacity: 0.9, 
                WebkitTextStroke: '1px var(--accent-primary)',
                textShadow: '0 0 30px rgba(244, 114, 182, 0.3)' 
              }}
            >
              CORE
            </motion.h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-50 text-center mt-[-5vh]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex flex-col items-center space-y-12"
        >
          {/* Central Navigation Menu */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              { name: 'ABOUT', path: '#about', icon: <User className="w-4 h-4" /> },
              { name: 'WORK', path: '#projects', icon: <Database className="w-4 h-4" /> },
              { name: 'CERTIFICATES', path: '#certificates', icon: <Award className="w-4 h-4" /> },
              { name: 'ONGOING', path: '#projects', icon: <Activity className="w-4 h-4" />, filter: 'in-progress' },
              { name: 'ACHIEVEMENTS', path: '#achievements', icon: <Trophy className="w-4 h-4" /> },
              { name: 'CONTACT', path: '#contact', icon: <Send className="w-4 h-4" /> },
              ...(isAdmin ? [{ name: 'ADMIN', path: '/admin', icon: <ShieldCheck className="w-4 h-4" />, isRoute: true }] : []),
            ].map((item: any) => (
              <Magnetic key={item.name} strength={0.3}>
                <Link
                  to={item.isRoute ? item.path : (item.filter ? `/?filter=${item.filter}#projects` : `/${item.path}`)}
                  onClick={(e) => {
                    if (!item.isRoute && item.path.startsWith('#')) {
                      const targetId = item.path.substring(1);
                      const element = document.getElementById(targetId);
                      if (element && window.location.pathname === '/') {
                        e.preventDefault();
                        element.scrollIntoView({ behavior: 'smooth' });
                        if (item.filter) {
                          const url = new URL(window.location.href);
                          url.searchParams.set('filter', item.filter);
                          window.history.pushState({}, '', url);
                          window.dispatchEvent(new PopStateEvent('popstate'));
                        }
                      }
                    }
                  }}
                  className={`group flex flex-col items-center space-y-3 p-6 glass-card border border-[var(--glass-border)] hover:border-accent/50 transition-all duration-500 hover:neon-glow min-w-[140px] relative overflow-hidden ${item.name === 'ADMIN' ? 'border-accent/30' : ''}`}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none">
                    <StarElement size={80} rotate={true} />
                  </div>
                  <div className="p-3 bg-[var(--text-primary)]/5 rounded-full group-hover:bg-accent/20 transition-all duration-500 text-accent group-hover:scale-110 group-hover:neon-glow">
                    {item.icon}
                  </div>
                  <span className="font-tech text-[10px] tracking-[0.3em] uppercase group-hover:text-accent transition-colors">
                    {item.name}
                  </span>
                </Link>
              </Magnetic>
            ))}
          </div>
          
          <div className="flex items-center space-x-4 opacity-20 animate-bounce pt-8">
            <MousePointer2 className="w-4 h-4" />
            <span className="font-tech text-[8px] tracking-[0.5em] uppercase">SCROLL_TO_EXPLORE</span>
          </div>
        </motion.div>
      </div>

      {/* Background Large Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <span className="text-[30vw] font-black opacity-[0.02] uppercase tracking-tighter select-none text-[var(--text-primary)]">
          SYSTEM
        </span>
      </div>
    </section>
  );
}
