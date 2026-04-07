import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Github, ArrowUpRight, Box, Activity, Zap, ExternalLink, Star, Cpu, Terminal, Shield } from 'lucide-react';
import { Project } from '../types';
import TextScramble from './TextScramble';
import StarElement from './StarElement';

interface ProjectsProps {
  projects: Project[];
}

interface ProjectCardProps {
  project: Project;
  index: number;
  key?: string;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className="group relative border-b border-white/5 py-12 hover:bg-accent/5 transition-colors duration-500 px-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Project Info */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center space-x-4">
            <span className="font-tech text-[10px] text-accent opacity-40">0{index + 1}</span>
            <div className="flex items-center space-x-2">
              <Cpu className="w-3 h-3 text-accent" />
              <span className="font-tech text-[10px] tracking-widest text-accent uppercase">{project.category}</span>
              {project.status === 'in-progress' && (
                <span className="ml-2 px-2 py-0.5 bg-accent/10 border border-accent/20 text-accent font-tech text-[8px] tracking-[0.2em] uppercase animate-pulse">
                  STILL_IN_PROGRESS
                </span>
              )}
            </div>
          </div>
          
          <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic editorial-title group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          
          <p className="max-w-2xl text-sm opacity-60 font-light leading-relaxed">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-3 pt-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-sm text-[9px] font-tech opacity-60">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Technical HUD Overlay (Visible on Hover) */}
        <div className="hidden lg:block relative w-64 h-32 overflow-hidden border border-white/5 bg-black/20 backdrop-blur-sm p-4">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="relative z-10 space-y-2">
            <div className="flex justify-between items-center border-b border-white/10 pb-1">
              <span className="text-[7px] font-tech text-accent">SYSTEM_ANALYSIS</span>
              <Activity className="w-2 h-2 text-accent animate-pulse" />
            </div>
            <div className="font-mono text-[7px] space-y-1 opacity-60">
              <div>[ ID: {project.id.slice(0, 12)} ]</div>
              <div>[ STATUS: {project.status === 'in-progress' ? 'IN_DEVELOPMENT' : 'OPERATIONAL'} ]</div>
              <div>[ DEPLOYED: {project.status === 'in-progress' ? 'PENDING' : '2024.Q4'} ]</div>
              <div className="flex items-center space-x-1">
                <div className={`w-1 h-1 ${project.status === 'in-progress' ? 'bg-yellow-500' : 'bg-accent'} rounded-full`} />
                <span>{project.status === 'in-progress' ? 'ENCRYPTION_PENDING' : 'ENCRYPTION_STABLE'}</span>
              </div>
            </div>
          </div>
          <motion.div 
            animate={{ y: [0, 128, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-[1px] bg-accent/30"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 hover:bg-accent/20 rounded-full transition-all border border-white/5 hover:neon-glow">
              <Github className="w-5 h-5" />
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 hover:bg-accent/20 rounded-full transition-all border border-white/5 hover:neon-glow">
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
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
    </motion.div>
  );
}

export default function Projects({ projects }: ProjectsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'all' | 'completed' | 'in-progress'>('all');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const filter = params.get('filter');
    if (filter === 'in-progress' || filter === 'completed' || filter === 'all') {
      setActiveTab(filter as any);
    }
  }, [location.search]);

  const filteredProjects = projects.filter(p => {
    if (activeTab === 'all') return true;
    if (activeTab === 'in-progress') return p.status === 'in-progress';
    return p.status !== 'in-progress';
  });

  return (
    <section id="projects" ref={containerRef} className="relative py-32 bg-[var(--bg-primary)] transition-colors duration-500 overflow-hidden">
      {/* Background Star Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <StarElement className="absolute top-20 left-[5%] pointer-events-auto" size={400} delay={0.5} />
        <StarElement className="absolute bottom-40 right-[5%] pointer-events-auto" size={600} delay={1} />
        <StarElement className="absolute top-1/2 left-1/4 pointer-events-auto" size={300} delay={1.5} />
        <StarElement className="absolute top-1/4 right-1/4 pointer-events-auto" size={200} delay={2} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-12 w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/5 pb-12 mb-20">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4 text-accent font-tech text-[10px] tracking-[0.6em] uppercase"
            >
              <Box className="w-4 h-4" />
              <span><TextScramble text="PROJECT_ARCHIVE_V7.0" /></span>
            </motion.div>
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">
              WORK<span className="text-accent italic editorial-title">S</span>
            </h2>
          </div>
          <div className="mt-8 md:mt-0 max-w-xs text-left md:text-right space-y-4">
            <p className="opacity-30 font-mono text-[10px] leading-relaxed uppercase tracking-widest">
              A collection of digital artifacts and neural experiments conducted between 2024-2026.
            </p>
            <div className="flex justify-end">
              <StarElement size={40} rotate={true} />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-4 mb-12">
          {[
            { id: 'all', label: 'ALL_SYSTEMS' },
            { id: 'completed', label: 'OPERATIONAL' },
            { id: 'in-progress', label: 'STILL_IN_PROGRESS' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-2 font-tech text-[10px] tracking-widest uppercase transition-all duration-300 border ${
                activeTab === tab.id 
                  ? 'bg-accent text-white border-accent neon-glow' 
                  : 'bg-white/5 border-white/10 opacity-40 hover:opacity-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Technical List Layout */}
        <div className="space-y-0 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
          {filteredProjects.length === 0 && (
            <div className="py-20 text-center opacity-20 font-tech text-xs tracking-widest">
              NO_PROJECTS_FOUND_IN_THIS_SECTOR
            </div>
          )}
        </div>

        {/* Bottom Call to Action */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 flex flex-col items-center space-y-8"
        >
          <div className="w-px h-24 bg-gradient-to-b from-accent to-transparent" />
          <div className="flex items-center space-x-8">
            <StarElement size={60} rotate={true} />
            <span className="font-tech text-[10px] tracking-[0.5em] text-accent uppercase">END_OF_ARCHIVE</span>
            <StarElement size={60} rotate={true} />
          </div>
          <div className="flex space-x-4">
            {[...Array(3)].map((_, i) => (
              <StarElement key={i} size={20} delay={i * 0.2} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
    </section>
  );
}
