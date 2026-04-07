import { motion } from 'motion/react';
import { Cpu, Code2, Globe, Database, Terminal, Activity, Zap, Layout, Server, Shield, Cloud, Brain } from 'lucide-react';
import { Skill } from '../types';
import TextScramble from './TextScramble';

interface ExpertiseProps {
  skills: Skill[];
}

const categoryIcons = {
  frontend: Globe,
  backend: Database,
  ai: Brain,
  tools: Terminal,
  languages: Code2,
  security: Shield,
  cloud: Cloud,
  infrastructure: Server,
};

const categoryColors = {
  frontend: "from-accent/20 to-purple-500/20",
  backend: "from-purple-500/20 to-accent/20",
  ai: "from-accent/20 to-purple-500/20",
  tools: "from-purple-500/20 to-accent/20",
  languages: "from-accent/20 to-purple-500/20",
  security: "from-purple-500/20 to-accent/20",
  cloud: "from-accent/20 to-purple-500/20",
  infrastructure: "from-purple-500/20 to-accent/20",
};

export default function Expertise({ skills }: ExpertiseProps) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="expertise" className="py-32 bg-[var(--bg-primary)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-ping" />
              <span className="font-tech text-[10px] tracking-[0.5em] text-accent uppercase">
                <TextScramble text="TECHNICAL_EXPERTISE" />
              </span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              CORE<br />
              <span className="text-transparent border-text">CAPABILITIES</span>
            </h2>
          </div>
          <div className="max-w-md text-right">
            <p className="text-sm text-[var(--text-primary)]/60 font-tech uppercase tracking-widest leading-relaxed">
              A specialized toolkit focused on AI integration, modern web architectures, and technical problem-solving.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {categories.map((category, idx) => {
            const Icon = categoryIcons[category as keyof typeof categoryIcons] || Code2;
            const categorySkills = skills.filter((s) => s.category === category);
            const colorClass = categoryColors[category as keyof typeof categoryColors] || "from-white/5 to-white/10";
            
            // Determine size based on index for a bento feel
            const size = idx === 0 ? "md:col-span-2 md:row-span-2" : 
                         idx === 2 ? "md:col-span-1 md:row-span-2" :
                         idx === 4 ? "md:col-span-2 md:row-span-1" : "md:col-span-1 md:row-span-1";

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`${size} group relative p-8 glass-card border border-[var(--glass-border)] hover:border-accent/50 transition-all duration-500 overflow-hidden`}
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                
                {/* Animated Border */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent animate-shimmer" />
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent animate-shimmer" />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="p-3 rounded-xl bg-[var(--text-primary)]/5 text-accent group-hover:scale-110 transition-transform duration-500">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="font-tech text-[10px] opacity-20 group-hover:opacity-100 transition-opacity">
                      0{idx + 1}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold tracking-tighter mb-4 group-hover:text-accent transition-colors uppercase">
                      <TextScramble text={category} autostart={false} />
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {categorySkills.map((skill) => (
                        <div key={skill.name} className="w-full space-y-1 mb-2 last:mb-0">
                          <div className="flex justify-between text-[8px] font-tech uppercase opacity-60">
                            <span>{skill.name}</span>
                            <span>{skill.level}%</span>
                          </div>
                          <div className="h-[1px] w-full bg-[var(--text-primary)]/5 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              transition={{ duration: 1.5, ease: "circOut" }}
                              className="h-full bg-accent"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative HUD Elements */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-20 transition-opacity">
                  <Activity className="w-4 h-4 animate-pulse" />
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-20 transition-opacity">
                  <Zap className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-1 md:row-span-1 glass-card border border-[var(--glass-border)] p-8 flex flex-col justify-center items-center text-center group hover:border-accent/50 transition-all"
          >
            <div className="text-4xl font-black text-accent mb-1">99%</div>
            <div className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">UPTIME_RELIABILITY</div>
            <div className="mt-4 w-full h-1 bg-[var(--text-primary)]/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "99%" }}
                className="h-full bg-accent"
              />
            </div>
          </motion.div>

          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-1 md:row-span-1 glass-card border border-[var(--glass-border)] p-8 flex flex-col justify-center items-center text-center group hover:border-accent/50 transition-all"
          >
            <div className="text-4xl font-black text-accent mb-1">2nd</div>
            <div className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">YEAR_B.E_STUDENT</div>
            <div className="mt-4 flex space-x-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
