import { motion } from 'framer-motion';
import skillsData from '../../data/skills.json';

const categories = [...new Set(skillsData.map(skill => skill.category))];

const categoryColors: Record<string, string> = {
  设计: 'surreal-accent-1',
  代码: 'surreal-accent-3',
  '3D': 'surreal-accent-2',
  动效: 'surreal-accent-4',
};

export default function Skills() {
  return (
    <section className="relative z-10 py-24 surreal-gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-surreal-accent-3 text-sm tracking-widest">// 梦境能力</span>
          <h2 className="font-cormorant text-4xl md:text-6xl font-bold mt-6">
            <span className="text-gradient-surreal">技能</span>{' '}
            <span className="text-surreal-text">领域</span>
          </h2>
          <p className="text-surreal-text-secondary mt-6 max-w-2xl mx-auto text-lg">
            在梦境与现实之间穿梭的能力集合
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((category, catIndex) => {
            const categorySkills = skillsData.filter(skill => skill.category === category);
            const colorClass = categoryColors[category] || 'surreal-accent-2';

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: catIndex * 0.2 }}
              >
                <div className="surreal-card p-8">
                  <h3 className={`font-cormorant text-2xl font-bold text-${colorClass} mb-6 flex items-center`}>
                    <motion.div
                      className={`w-3 h-3 rounded-full bg-${colorClass}`}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className="ml-3">{category}</span>
                  </h3>
                  <div className="space-y-6">
                    {categorySkills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: catIndex * 0.2 + skillIndex * 0.05 }}
                        className="group"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-space-grotesk text-lg font-medium text-surreal-text group-hover:text-surreal-accent-2 transition-colors">
                            {skill.name}
                          </span>
                          <span className="font-mono text-sm text-surreal-accent-4">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-surreal-bg/50 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: catIndex * 0.2 + skillIndex * 0.05 + 0.2 }}
                            className={`h-full bg-gradient-to-r from-${colorClass} to-surreal-accent-2 relative rounded-full`}
                            style={{
                              boxShadow: `0 0 10px var(--${colorClass})`
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    className={`absolute -top-3 -right-3 w-6 h-6 rounded-full bg-${colorClass}/30 blur-md`}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-wrap justify-center gap-4"
        >
          {skillsData.slice(0, 8).map((skill, index) => {
            const colorClass = categoryColors[skill.category] || 'surreal-accent-2';
            
            return (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 3 }}
                className={`px-5 py-2 rounded-full bg-${colorClass}/10 border border-${colorClass}/30 text-${colorClass} font-space-grotesk text-sm font-medium`}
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