import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { Globe, Activity, Shield, Cpu, Zap, Heart, Brain, Lock } from 'lucide-react';
import TextScramble from './TextScramble';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("INITIALIZING_SYSTEM");

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    const texts = [
      "LOADING_NEURAL_NETWORKS",
      "ESTABLISHING_SECURE_CONNECTION",
      "DECRYPTING_ASSETS",
      "SYNCING_SYNAPSES",
      "SYSTEM_READY"
    ];

    let textIdx = 0;
    const textInterval = setInterval(() => {
      if (textIdx < texts.length) {
        setLoadingText(texts[textIdx]);
        textIdx++;
      } else {
        clearInterval(textInterval);
      }
    }, 600);

    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: "circIn" }}
      className="fixed inset-0 z-[9999] bg-[var(--bg-primary)] flex flex-col items-center justify-center overflow-hidden transition-colors duration-500"
    >
      {/* Hacking Animation Background - Layered HUD */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Matrix Rain Layer */}
        <div className="absolute inset-0 flex justify-around opacity-[0.07]">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -1000, opacity: 0 }}
              animate={{ 
                y: [null, 2000],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 2 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="font-mono text-[7px] text-accent leading-none whitespace-nowrap flex flex-col items-center"
              style={{ writingMode: 'vertical-rl' }}
            >
              {Array.from({ length: 60 }, () => {
                const chars = "01010101ABCDEF<>[]{}/\\|!@#$%^&*()_+";
                return chars[Math.floor(Math.random() * chars.length)];
              }).join('')}
            </motion.div>
          ))}
        </div>

        {/* HUD Elements - Inspired by Images */}
        <div className="absolute inset-0 opacity-30">
          {/* Top Left: World Map / Grid */}
          <div className="absolute top-12 left-12 w-72 h-44 border border-accent/20 p-3 overflow-hidden bg-accent/5 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-2 border-b border-accent/20 pb-1">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-accent animate-ping rounded-full" />
                <span className="text-[8px] font-tech text-accent tracking-widest">NETWORK_SCANNER_V4</span>
              </div>
              <Globe className="w-3 h-3 text-accent" />
            </div>
            <div className="w-full h-full bg-grid opacity-30" />
            <motion.div 
              animate={{ x: [-300, 500] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-transparent via-accent/30 to-transparent skew-x-12"
            />
            <div className="absolute bottom-3 left-3 font-mono text-[7px] text-accent/60 leading-relaxed">
              <span className="text-accent">SRC:</span> 127.0.0.1<br />
              <span className="text-accent">DST:</span> 192.168.0.1<br />
              <span className="text-accent">PRT:</span> TCP/8080
            </div>
            <div className="absolute bottom-3 right-3 flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [2, 8, 2] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1 bg-accent/40"
                />
              ))}
            </div>
          </div>

          {/* Top Right: Radar / Scanning */}
          <div className="absolute top-12 right-12 w-56 h-56 border border-accent/20 rounded-full flex items-center justify-center bg-accent/5 backdrop-blur-sm">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-r-2 border-accent/40 rounded-full"
              style={{ background: 'conic-gradient(from 0deg, transparent 0%, var(--accent-primary) 20%, transparent 40%)' }}
            />
            <div className="w-full h-full border border-accent/10 rounded-full flex items-center justify-center relative">
              <div className="w-4/5 h-4/5 border border-accent/10 rounded-full" />
              <div className="w-3/5 h-3/5 border border-accent/10 rounded-full" />
              <div className="w-2/5 h-2/5 border border-accent/10 rounded-full" />
              <div className="w-1/5 h-1/5 border border-accent/10 rounded-full" />
              
              {/* Crosshair */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <div className="w-full h-[1px] bg-accent" />
                <div className="w-[1px] h-full bg-accent" />
              </div>

              {/* Random Blips */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0.5, 1.5, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                  className="absolute w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_10px_var(--accent-primary)]"
                  style={{ 
                    top: `${25 + Math.random() * 50}%`, 
                    left: `${25 + Math.random() * 50}%` 
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Left: Bio/Neural Data */}
          <div className="absolute bottom-12 left-12 w-72 space-y-4 bg-accent/5 p-5 border border-accent/10 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2 border-b border-accent/20 pb-1">
              <span className="text-[8px] font-tech text-accent tracking-widest">BIOMETRIC_STATUS_OK</span>
              <Activity className="w-3 h-3 text-accent" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-4">
                <Heart className="w-5 h-5 text-accent animate-pulse" />
                <div className="flex-1 h-5 bg-accent/5 overflow-hidden relative border border-accent/20">
                  <motion.div 
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-accent/30"
                  />
                </div>
                <span className="text-[8px] font-mono text-accent w-12">72_BPM</span>
              </div>
              <div className="flex items-center space-x-4">
                <Brain className="w-5 h-5 text-accent" />
                <div className="flex-1 h-5 bg-accent/5 overflow-hidden relative border border-accent/20">
                  <motion.div 
                    animate={{ x: ['100%', '-100%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-accent/30"
                  />
                </div>
                <span className="text-[8px] font-mono text-accent w-12">84%_SYN</span>
              </div>
              <div className="flex items-center space-x-4">
                <Zap className="w-5 h-5 text-accent" />
                <div className="flex-1 h-5 bg-accent/5 overflow-hidden relative border border-accent/20">
                  <motion.div 
                    animate={{ scaleX: [0, 1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-accent/30 origin-left"
                  />
                </div>
                <span className="text-[8px] font-mono text-accent w-12">98%_PWR</span>
              </div>
            </div>
          </div>

          {/* Bottom Right: System Logs */}
          <div className="absolute bottom-12 right-12 w-56 text-right font-mono text-[8px] text-accent/70 space-y-2 bg-accent/5 p-4 border border-accent/10 backdrop-blur-sm">
            <div className="text-accent font-tech text-[9px] border-b border-accent/20 pb-1 mb-2">SYSTEM_LOGS</div>
            <div>[ ACCESS_GRANTED ]</div>
            <div>[ ENCRYPTION_STABLE ]</div>
            <div>[ BYPASSING_FIREWALL... ]</div>
            <motion.div 
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-accent font-bold"
            >
              [ INJECTING_PAYLOAD_V3 ]
            </motion.div>
            <div className="text-[6px] opacity-40">
              0x4A 0x2F 0x99 0x1B 0xCC<br />
              0x12 0x88 0xFE 0x01 0x44
            </div>
          </div>
        </div>
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      
      {/* Central HUD Element */}
      <div className="relative w-64 h-64 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border border-accent/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border border-accent/10 border-dashed rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 bg-accent/20 rounded-full blur-xl"
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-tech text-xl font-black text-accent">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Loading Text */}
      <div className="mt-12 space-y-4 text-center z-10">
        <div className="font-tech text-[10px] tracking-[0.5em] text-accent uppercase">
          <TextScramble text={loadingText} />
        </div>
        
        {/* Progress Bar */}
        <div className="w-64 h-[1px] bg-white/5 relative overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="absolute inset-y-0 left-0 bg-accent"
          />
        </div>
      </div>

      {/* Corner Brackets */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-accent/30" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-accent/30" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-accent/30" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-accent/30" />
    </motion.div>
  );
}
