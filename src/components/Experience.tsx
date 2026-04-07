import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { Briefcase, MapPin, Calendar, Cpu, Activity, ExternalLink } from 'lucide-react';
import { Experience } from '../types';
import TextScramble from './TextScramble';
import StarElement from './StarElement';

interface ExperienceProps {
  experiences: Experience[];
}

function ExperienceCard({ experience, index }: { experience: Experience; index: number; key?: string }) {
  const [isHovered, setIsHovered] = useState(false);

  const CardWrapper = experience.link ? motion.a : motion.div;

  return (
    <CardWrapper
      {...(experience.link ? { href: experience.link, target: "_blank", rel: "noopener noreferrer" } : {})}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`group relative border-b border-white/5 py-12 hover:bg-accent/5 transition-colors duration-500 px-4 ${experience.link ? 'cursor-pointer block' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
        <div className="flex-1 space-y-4">
          <div className="flex items-center space-x-4">
            <span className="font-tech text-[10px] text-accent opacity-40">EXP_0{index + 1}</span>
            <div className="flex items-center space-x-2">
              <Briefcase className="w-3 h-3 text-accent" />
              <span className="font-tech text-[10px] tracking-widest text-accent uppercase">{experience.type}</span>
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic editorial-title group-hover:text-accent transition-colors">
              {experience.role}
            </h3>
            <div className="flex items-center space-x-3 text-accent/80 font-tech text-xs tracking-widest uppercase">
              <span>{experience.company}</span>
              <span className="opacity-20">|</span>
              <div className="flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{experience.location}</span>
              </div>
            </div>
          </div>

          <p className="max-w-3xl text-sm opacity-60 font-light leading-relaxed">
            {experience.description}
          </p>

          {experience.link && (
            <div className="pt-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-sm font-tech text-[10px] tracking-widest text-accent uppercase group-hover:bg-accent/20 transition-all">
                <ExternalLink className="w-3 h-3" />
                <span>VIEW_OFFER_LETTER</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-end space-y-4">
          <div className="flex items-center space-x-2 px-4 py-2 bg-white/5 border border-white/10 rounded-sm font-tech text-[10px] tracking-widest text-accent">
            <Calendar className="w-3 h-3" />
            <span>{experience.period}</span>
          </div>
          
          {/* Technical HUD */}
          <div className="hidden lg:block relative w-48 h-24 overflow-hidden border border-white/5 bg-black/20 backdrop-blur-sm p-3">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="relative z-10 space-y-2">
              <div className="flex justify-between items-center border-b border-white/10 pb-1">
                <span className="text-[6px] font-tech text-accent">NODE_STATUS</span>
                <Activity className="w-2 h-2 text-accent animate-pulse" />
              </div>
              <div className="font-mono text-[6px] space-y-1 opacity-60">
                <div>[ SECTOR: {experience.company.toUpperCase()} ]</div>
                <div>[ ACCESS: GRANTED ]</div>
                <div>[ UPTIME: {experience.period} ]</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Star */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isHovered ? { opacity: 1, scale: 1.1 } : { opacity: 0, scale: 0.8 }}
        className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 pointer-events-none z-20"
      >
        <div className="relative">
          <StarElement size={120} className="md:w-[200px] md:h-[200px]" rotate={true} isExternalHover={isHovered} hoverDelay={0.5} />
          <div className="absolute inset-0 flex items-center justify-center">
            <StarElement size={60} className="md:w-[100px] md:h-[100px]" rotate={true} delay={0.5} isExternalHover={isHovered} hoverDelay={0} />
          </div>
        </div>
      </motion.div>
    </CardWrapper>
  );
}

export default function ExperienceSection({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="relative py-32 bg-[var(--bg-primary)] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-12 w-full relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/5 pb-12 mb-20">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4 text-accent font-tech text-[10px] tracking-[0.6em] uppercase"
            >
              <Cpu className="w-4 h-4" />
              <span><TextScramble text="PROFESSIONAL_LOG_V2.0" /></span>
            </motion.div>
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">
              EXP<span className="text-accent italic editorial-title">E</span>RIENCE
            </h2>
          </div>
          <div className="mt-8 md:mt-0 max-w-xs text-left md:text-right space-y-4">
            <p className="opacity-30 font-mono text-[10px] leading-relaxed uppercase tracking-widest">
              A chronological record of professional deployments and technical internships.
            </p>
            <div className="flex justify-end">
              <StarElement size={40} rotate={true} />
            </div>
          </div>
        </div>

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>
      </div>
      
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
    </section>
  );
}
