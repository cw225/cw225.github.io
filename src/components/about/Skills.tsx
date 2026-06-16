import { motion } from 'framer-motion';
import skillsData from '../../data/skills.json';

const categories = [...new Set(skillsData.map(skill => skill.category))];

const categoryColors: Record<string, string> = {
  设计: 'cyber-pink',
  代码: 'cyber-cyan',
  '3D': 'cyber-purple',
  动效: 'cyber-yellow',
};

export default function Skills() {
  return (
    <section className="relative z-10 py-20 bg-cyber-bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyber-green text-sm tracking-widest">// 技能</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-cyber-text mt-4">
            <span className="text-cyber-green text-shadow-neon-yellow">技能</span>{' '}
            <span className="text-cyber-cyan text-shadow-neon-cyan">栈</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((category, catIndex) => {
            const categorySkills = skillsData.filter(skill => skill.category === category);
            const colorClass = categoryColors[category] || 'cyber-cyan';

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.2 }}
              >
                <div className="cyber-card p-6 cyber-glow-hover">
                  <div className="cyber-card-corner cyber-card-corner-tl" />
                  <div className="cyber-card-corner cyber-card-corner-tr" />
                  <div className="cyber-card-corner cyber-card-corner-bl" />
                  <div className="cyber-card-corner cyber-card-corner-br" />
                  <div className="cyber-scan-overlay" />
                  <div className="cyber-card-inner">
                    <h3 className={`font-orbitron text-xl font-bold text-${colorClass} mb-6 flex items-center`}>
                      <span className={`w-2 h-2 rounded-full bg-${colorClass} mr-3 animate-pulse`} />
                      <span className="text-cyber-cyan">//</span> {category.toUpperCase()}
                    </h3>
                    <div className="space-y-4">
                      {categorySkills.map((skill, skillIndex) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: catIndex * 0.2 + skillIndex * 0.05 }}
                          className="group"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-rajdhani text-lg font-semibold text-cyber-text group-hover:text-cyber-cyan transition-colors">
                              <span className="text-cyber-purple">+</span> {skill.name}
                            </span>
                            <span className="font-mono text-sm text-cyber-text-secondary">
                              <span className="text-cyber-green">[{skill.level}]</span>%
                            </span>
                          </div>
                          <div className="h-2 bg-cyber-bg rounded-full overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent animate-pulse" />
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: catIndex * 0.2 + skillIndex * 0.05 + 0.2 }}
                              className={`h-full bg-${colorClass} relative`}
                              style={{
                                boxShadow: skill.level >= 80 
                                  ? `0 0 15px var(--cyber-${colorClass.replace('cyber-', '')}), 0 0 30px var(--cyber-${colorClass.replace('cyber-', '')})` 
                                  : `0 0 8px var(--cyber-${colorClass.replace('cyber-', '')})`
                              }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-4"
        >
          {skillsData.slice(0, 8).map((skill, index) => {
            const colorClass = categoryColors[skill.category] || 'cyber-cyan';
            
            return (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`px-4 py-2 bg-${colorClass}/10 border border-${colorClass}/30 text-${colorClass} font-mono text-sm font-semibold`}
              >
                {skill.name}
              </motion.span>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
