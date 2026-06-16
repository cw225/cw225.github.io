import { motion } from 'framer-motion';
import { Briefcase, Building, BookOpen, GraduationCap } from 'lucide-react';
import experiencesData from '../../data/experiences.json';

const iconMap: Record<string, typeof Briefcase> = {
  briefcase: Briefcase,
  building: Building,
  'book-open': BookOpen,
  'graduation-cap': GraduationCap,
};

export default function Timeline() {
  return (
    <section id="about" className="relative z-10 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyber-pink text-sm tracking-widest">// 关于我</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-cyber-text mt-4">
            <span className="text-shadow-neon-pink">职业</span>{' '}
            <span className="text-cyber-cyan text-shadow-neon-cyan">时间线</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-pink via-cyber-cyan to-cyber-purple hidden md:block" />

          <div className="space-y-12">
            {experiencesData.map((experience, index) => {
              const IconComponent = iconMap[experience.icon] || Briefcase;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={experience.date}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`w-full md:w-1/2 px-4 ${isLeft ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <motion.div
                      className="cyber-card p-6 group cyber-glow-hover"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="cyber-card-corner cyber-card-corner-tl" />
                      <div className="cyber-card-corner cyber-card-corner-tr" />
                      <div className="cyber-card-corner cyber-card-corner-bl" />
                      <div className="cyber-card-corner cyber-card-corner-br" />
                      <div className="cyber-scan-overlay" />
                      <div className={`flex items-center ${isLeft ? 'md:justify-end' : 'justify-start'} mb-4 cyber-card-inner`}>
                        <motion.div
                          className={`p-3 bg-cyber-cyan/10 border border-cyber-cyan/50 ${
                            isLeft ? 'md:ml-4' : 'mr-4'
                          }`}
                          whileHover={{ rotate: 180, borderColor: '#ff00ff', backgroundColor: 'rgba(255,0,255,0.1)' }}
                          transition={{ duration: 0.5 }}
                        >
                          <IconComponent className="text-cyber-cyan" size={24} />
                        </motion.div>
                        <div>
                          <span className="font-mono text-cyber-yellow text-xs tracking-wider block">
                            <span className="text-cyber-green">&lt;</span>{experience.date}<span className="text-cyber-green">/&gt;</span>
                          </span>
                          <h3 className="font-orbitron text-xl font-bold text-cyber-text mt-1 group-hover:text-cyber-cyan transition-colors">
                            [{experience.title}]
                          </h3>
                        </div>
                      </div>
                      <div className="cyber-card-inner">
                        <p className="font-rajdhani text-lg text-cyber-text-secondary mb-2">
                          <span className="text-cyber-pink">::</span> {experience.subtitle}
                        </p>
                        <p className="text-cyber-text-secondary text-sm leading-relaxed">
                          {experience.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyber-bg border-2 border-cyber-cyan shadow-neon-cyan" />

                  <div className="w-full md:w-1/2 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
