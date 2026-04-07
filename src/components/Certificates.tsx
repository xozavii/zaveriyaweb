import { motion } from 'motion/react';
import { useState } from 'react';
import { Award, Calendar, ExternalLink, ShieldCheck, Zap, Activity, Cpu, Shield } from 'lucide-react';
import { Certificate } from '../types';
import TextScramble from './TextScramble';
import StarElement from './StarElement';

interface CertificatesProps {
  certificates: Certificate[];
}

interface CertificateCardProps {
  cert: Certificate;
  index: number;
  key?: string;
}

function CertificateCard({ cert, index }: CertificateCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      key={cert.id}
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative glass-card border border-white/5 hover:border-accent/40 p-6 transition-all duration-500 overflow-hidden flex items-center space-x-6 cursor-pointer block"
    >
      {/* Compact Icon Container */}
      <div className="relative flex-shrink-0 w-16 h-16 bg-accent/5 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-500 group-hover:scale-110 group-hover:neon-glow">
        <Award className="w-8 h-8 text-accent opacity-60 group-hover:opacity-100 transition-all duration-500" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-1 border border-accent/10 border-dashed rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </div>

      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-tech text-[9px] tracking-widest text-accent uppercase">
            {cert.issuer}
          </span>
          <div className="flex items-center space-x-1 font-mono text-[8px] opacity-40">
            <Calendar className="w-2 h-2" />
            <span>{cert.date}</span>
          </div>
        </div>
        <h3 className="text-lg font-bold tracking-tighter uppercase group-hover:text-accent transition-colors leading-tight">
          {cert.title}
        </h3>
        <div className="flex items-center space-x-4 pt-2">
          <div className="flex items-center space-x-1">
            <ShieldCheck className="w-3 h-3 text-accent/60" />
            <span className="font-tech text-[7px] opacity-40 uppercase tracking-widest">VERIFIED</span>
          </div>
          {cert.link && (
            <div className="flex items-center space-x-1 text-accent font-tech text-[7px] tracking-widest">
              <ExternalLink className="w-3 h-3" />
              <span>VIEW_CREDENTIAL</span>
            </div>
          )}
        </div>
      </div>

      {/* Hover Star */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isHovered ? { opacity: 0.4, scale: 1.1 } : { opacity: 0, scale: 0.8 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
      >
        <div className="relative">
          <StarElement size={100} className="md:w-[180px] md:h-[180px]" rotate={true} isExternalHover={isHovered} hoverDelay={0.5} />
          <div className="absolute inset-0 flex items-center justify-center">
            <StarElement size={50} className="md:w-[90px] md:h-[90px]" rotate={true} delay={0.5} isExternalHover={isHovered} hoverDelay={0} />
          </div>
        </div>
      </motion.div>

      {/* HUD Decoration */}
      <div className="absolute bottom-2 right-2 opacity-10 group-hover:opacity-30 transition-opacity">
        <div className="font-mono text-[6px] text-accent">
          [ CERT_ID: {cert.id.slice(0, 8)} ]
        </div>
      </div>
    </motion.a>
  );
}

export default function Certificates({ certificates }: CertificatesProps) {
  return (
    <section id="certificates" className="py-32 bg-[var(--bg-primary)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <StarElement className="absolute top-1/4 left-[10%] pointer-events-auto" size={300} delay={0.5} />
        <StarElement className="absolute bottom-1/4 right-[10%] pointer-events-auto" size={400} delay={1} />
        <StarElement className="absolute top-1/2 right-1/4 pointer-events-auto" size={150} delay={1.5} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-accent rounded-full animate-ping" />
              <span className="font-tech text-[10px] tracking-[0.5em] text-accent uppercase">
                <TextScramble text="VERIFIED_CREDENTIALS" />
              </span>
              <StarElement size={20} />
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              CERTIFI<br />
              <span className="text-transparent border-text">CATES</span>
            </h2>
          </div>
          <div className="max-w-md text-right space-y-4">
            <p className="text-sm text-[var(--text-primary)]/60 font-tech uppercase tracking-widest leading-relaxed">
              A record of my professional growth and specialized training in artificial intelligence, cloud architecture, and cybersecurity.
            </p>
            <div className="flex justify-end">
              <StarElement size={40} rotate={true} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <CertificateCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>

        {/* Bottom Decoration */}
        <div className="mt-20 flex justify-center space-x-12">
          {[...Array(3)].map((_, i) => (
            <StarElement key={i} size={30} delay={i * 0.3} />
          ))}
        </div>
      </div>
    </section>
  );
}
