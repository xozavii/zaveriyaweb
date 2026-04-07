import { motion } from 'motion/react';
import { Trophy, Award, Star, Target, Zap, Activity, Brain } from 'lucide-react';
import TextScramble from './TextScramble';
import StarElement from './StarElement';

const achievements = [
  {
    title: "Top 3 Rank Holder",
    description: "Achieved a top 3 rank in 1st Year Engineering, demonstrating academic excellence and dedication to studies.",
    icon: Star,
    date: "2025",
    category: "ACADEMIC"
  },
  {
    title: "Invento First Prize",
    description: "Won first prize in a non-technical critical thinking event, demonstrating exceptional problem-solving and analytical skills.",
    icon: Trophy,
    date: "2025",
    category: "COMPETITION"
  },
  {
    title: "Cybersecurity CTF",
    description: "Successfully participated in a Cybersecurity Bootcamp & CTF Competition organized by CySeck, gaining hands-on experience in security protocols.",
    icon: Target,
    date: "2025",
    category: "SECURITY"
  },
  {
    title: "Enterprise Design Thinking",
    description: "Certified Practitioner by IBM SkillsBuild, applying human-centered design principles to solve complex business problems.",
    icon: Award,
    date: "2025",
    category: "DESIGN"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-32 bg-[var(--bg-primary)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <StarElement className="absolute top-1/4 right-[10%]" size={300} delay={0.5} />
        <StarElement className="absolute bottom-1/4 left-[10%]" size={400} delay={1} />
        <StarElement className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size={200} delay={1.5} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-accent rounded-full animate-ping" />
              <span className="font-tech text-[10px] tracking-[0.5em] text-accent uppercase">
                <TextScramble text="MILESTONES_LOG" />
              </span>
              <StarElement size={20} />
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              KEY<br />
              <span className="text-transparent border-text">ACHIEVEMENTS</span>
            </h2>
          </div>
          <div className="max-w-md text-right space-y-4">
            <p className="text-sm text-[var(--text-primary)]/60 font-tech uppercase tracking-widest leading-relaxed">
              A record of significant accomplishments, competitive victories, and professional milestones that define my journey.
            </p>
            <div className="flex justify-end">
              <StarElement size={40} rotate={true} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-8 glass-card border border-white/5 hover:border-accent/50 transition-all duration-500"
            >
              <div className="relative z-10 flex items-start space-x-6">
                <div className="p-4 rounded-2xl bg-white/5 text-accent group-hover:scale-110 transition-transform duration-500">
                  <achievement.icon className="w-8 h-8" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-tech text-[10px] text-accent tracking-widest">{achievement.category}</span>
                    <span className="font-tech text-[10px] opacity-40">{achievement.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight uppercase group-hover:text-accent transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-[var(--text-primary)]/60 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>

              {/* Decorative HUD Elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none z-20">
                <StarElement size={150} rotate={true} />
              </div>
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-20 transition-opacity">
                <Zap className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 glass-card border border-white/5 flex flex-wrap justify-around items-center gap-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <StarElement className="absolute -left-10 -top-10" size={100} />
            <StarElement className="absolute -right-10 -bottom-10" size={100} />
          </div>
          <div className="text-center relative z-10">
            <div className="text-3xl font-black text-accent">10+</div>
            <div className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">CERTIFICATIONS</div>
          </div>
          <div className="w-[1px] h-12 bg-white/10 hidden md:block" />
          <div className="text-center relative z-10">
            <div className="text-3xl font-black text-accent">5+</div>
            <div className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">LIVE_PROJECTS</div>
          </div>
          <div className="w-[1px] h-12 bg-white/10 hidden md:block" />
          <div className="text-center relative z-10">
            <div className="text-3xl font-black text-accent">100%</div>
            <div className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">DEDICATION</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
