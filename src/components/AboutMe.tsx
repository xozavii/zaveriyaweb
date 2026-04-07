import { motion } from 'motion/react';
import { User, MapPin, GraduationCap, Code, Shield, Heart, Trophy, Star as StarIcon, Users, Camera } from 'lucide-react';
import StarElement from './StarElement';

const STATS = [
  { icon: <Trophy className="w-4 h-4" />, label: "Rank Holder", value: "Top 3 (1st Year)" },
  { icon: <StarIcon className="w-4 h-4" />, label: "Incubation", value: "VTU AI Project" },
  { icon: <Users className="w-4 h-4" />, label: "Leadership", value: "Cultural Head" },
  { icon: <Camera className="w-4 h-4" />, label: "Media", value: "Incharge (PUC)" }
];

export default function AboutMe() {
  return (
    <section id="about" className="py-24 bg-[var(--bg-primary)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] gap-12 items-center">
          {/* Photo Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative w-full aspect-square max-w-[200px] md:max-w-[280px]">
              {/* Decorative Rings */}
              <div className="absolute inset-0 border border-accent/20 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 border border-accent/10 rounded-full animate-reverse-spin" />
              
              {/* Image Container */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-accent/30 neon-glow group">
                <img 
                  src="https://lh3.googleusercontent.com/d/1i-6Q2nNW0ug_QCxquCd4ju4itgcwlIQJ" 
                  alt="Zaveriya" 
                  className="w-full h-full object-cover group-hover:scale-100 transition-all duration-700 scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-accent/10 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Floating Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-accent text-white px-6 py-3 rounded-full font-tech text-[10px] tracking-widest shadow-xl z-20"
              >
                AI_STUDENT_V2
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-[var(--bg-primary)] border border-accent/30 text-accent px-6 py-3 rounded-full font-tech text-[10px] tracking-widest shadow-xl z-20"
              >
                INDIA_KARNATAKA
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 md:space-y-8"
          >
            <div>
              <div className="flex items-center space-x-2 md:space-x-4 mb-2 md:mb-4">
                <StarElement size={16} />
                <span className="font-tech text-[8px] md:text-xs tracking-[0.3em] text-accent uppercase">SYSTEM_IDENTITY_VERIFIED</span>
              </div>
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none">
                I'M <span className="text-accent editorial-title italic">ZAVERIYA</span>
              </h2>
            </div>

              <div className="space-y-3 md:space-y-6">
                <p className="text-sm md:text-2xl font-light leading-relaxed opacity-90">
                  A 2nd-year <span className="text-accent font-bold">AI & Data Science (AIDS)</span> B.E. Engineering student from <span className="underline decoration-accent/30 underline-offset-8">Belgaum, Karnataka, India</span>.
                </p>
                
                <p className="opacity-60 text-xs md:text-lg leading-relaxed font-light hidden md:block">
                  Adaptable and fast-learning student specializing in Artificial Intelligence & Data Science, with a strong interest in AI, Cyber Forensics, Web Development, and Mental Wellness Technology. Currently incubated under VTU, working on innovative AI-based projects. Strong communicator, creative thinker, and goal-driven with a passion for real-world tech solutions.
                </p>
              </div>

              {/* Resume Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4 pt-2 md:pt-4">
              {STATS.map((stat, i) => (
                <div key={i} className="p-4 glass-card border border-[var(--glass-border)] rounded-xl flex items-center space-x-4">
                  <div className="p-2 bg-accent/10 rounded-lg text-accent">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-[8px] font-tech opacity-40 uppercase tracking-widest">{stat.label}</div>
                    <div className="text-xs font-bold">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 flex flex-wrap gap-4">
              {['AI_RESEARCH', 'CYBER_FORENSICS', 'WEB_DEV', 'UI_UX', 'MENTAL_WELLNESS'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-accent/5 border border-accent/20 rounded-full text-[10px] font-tech tracking-widest text-accent/60 hover:bg-accent hover:text-white transition-all cursor-default">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Symmetrical background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-5">
        <div className="absolute top-1/4 -left-20 w-96 h-96 border border-accent rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 border border-accent rounded-full animate-pulse" />
      </div>
    </section>
  );
}
