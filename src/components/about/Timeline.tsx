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
  const totalItems = experiencesData.length;
  const itemHeight = 320;
  
  return (
    <section id="about" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center space-x-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="w-3 h-3 rounded-full bg-surreal-accent-1"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-mono text-surreal-accent-1 text-sm tracking-widest">// 梦境之旅</span>
            <motion.div
              className="w-3 h-3 rounded-full bg-surreal-accent-2"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </motion.div>
          <h2 className="font-cormorant text-4xl md:text-6xl font-bold mt-6">
            <span className="text-gradient-surreal">职业</span>{' '}
            <span className="text-surreal-text">时间线</span>
          </h2>
          <motion.p
            className="text-surreal-text-secondary mt-6 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            在现实与梦境之间穿梭，记录每一段独特的旅程
          </motion.p>
        </motion.div>

        <div className="relative">
          <svg 
            className="absolute left-1/2 top-0 w-32 -translate-x-1/2 pointer-events-none" 
            style={{ height: `${totalItems * itemHeight + 80}px` }}
            viewBox={`0 0 120 ${totalItems * itemHeight + 80}`} 
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="dna-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#c084fc" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="dna-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#c084fc" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.8" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            <motion.path
              d={experiencesData.map((_, index) => {
                const yPos = 60 + (index * itemHeight);
                const prevY = index === 0 ? 20 : 60 + ((index - 1) * itemHeight);
                return index === 0 
                  ? `M60 20 Q30 ${yPos - 50} 60 ${yPos}` 
                  : ` Q90 ${yPos - 50} 60 ${yPos}`;
              }).join('')}
              fill="none"
              stroke="url(#dna-gradient-1)"
              strokeWidth="3"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5 }}
            />
            <motion.path
              d={experiencesData.map((_, index) => {
                const yPos = 60 + (index * itemHeight);
                const prevY = index === 0 ? 20 : 60 + ((index - 1) * itemHeight);
                return index === 0 
                  ? `M60 20 Q90 ${yPos - 50} 60 ${yPos}` 
                  : ` Q30 ${yPos - 50} 60 ${yPos}`;
              }).join('')}
              fill="none"
              stroke="url(#dna-gradient-2)"
              strokeWidth="3"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, delay: 0.3 }}
            />

            {experiencesData.map((_, index) => {
              const yPos = 60 + (index * itemHeight);
              return (
                <g key={`dna-node-${index}`}>
                  <motion.circle
                    cx="60"
                    cy={yPos}
                    r="18"
                    fill="rgba(15, 15, 25, 0.8)"
                    stroke="url(#dna-gradient-1)"
                    strokeWidth="2"
                    initial={{ r: 0, opacity: 0 }}
                    whileInView={{ r: 18, opacity: 1 }}
                    viewport={{ once: true }}
                    animate={{ 
                      strokeWidth: [2, 3, 2],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.2,
                      strokeWidth: { duration: 2, repeat: Infinity },
                      opacity: { duration: 2, repeat: Infinity }
                    }}
                  />
                  <motion.circle
                    cx="60"
                    cy={yPos}
                    r="8"
                    fill="url(#dna-gradient-1)"
                    initial={{ r: 0 }}
                    whileInView={{ r: 8 }}
                    viewport={{ once: true }}
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{ 
                      duration: 0.3, 
                      delay: index * 0.2 + 0.2,
                      scale: { duration: 2, repeat: Infinity },
                      opacity: { duration: 2, repeat: Infinity }
                    }}
                  />
                  <motion.circle
                    cx="60"
                    cy={yPos}
                    r="4"
                    fill="#fff"
                    initial={{ r: 0, opacity: 0 }}
                    whileInView={{ r: 4, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
                  />
                </g>
              );
            })}
          </svg>

          <div className="space-y-0" style={{ height: `${totalItems * itemHeight + 40}px` }}>
            {experiencesData.map((experience, index) => {
              const IconComponent = iconMap[experience.icon] || Briefcase;
              const isLeft = index % 2 === 0;
              const itemTop = index * itemHeight;

              return (
                <motion.div
                  key={experience.date}
                  initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`absolute w-full flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:flex-row-reverse' : ''
                  }`}
                  style={{ top: `${itemTop + 10}px` }}
                >
                  <div className={`w-full md:w-1/2 px-4 ${isLeft ? 'md:text-right md:pr-32' : 'md:pl-32'}`}>
                    <motion.div
                      className="glass-effect p-6 md:p-8 group rounded-2xl"
                      whileHover={{ scale: 1.03, rotate: isLeft ? '-1deg' : '1deg' }}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="relative overflow-hidden rounded-xl mb-6">
                        <motion.img
                          src={experience.image}
                          alt={experience.title}
                          className="w-full h-48 object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surreal-bg/60 to-transparent" />
                        <motion.div
                          className="absolute inset-0 bg-surreal-accent-2/10 flex items-center justify-center"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <motion.div
                            className="w-16 h-16 rounded-full border-2 border-surreal-accent-2/50 flex items-center justify-center"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <IconComponent className="text-surreal-accent-2" size={28} />
                          </motion.div>
                        </motion.div>
                      </div>

                      <div className={`flex items-center ${isLeft ? 'md:justify-end' : 'justify-start'} mb-4`}>
                        <motion.div
                          className={`p-3 bg-surreal-accent-2/10 border border-surreal-accent-2/30 rounded-full ${
                            isLeft ? 'md:ml-4' : 'mr-4'
                          }`}
                          whileHover={{ 
                            rotate: 180, 
                            borderColor: '#ff6b9d', 
                            backgroundColor: 'rgba(255,107,157,0.1)' 
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          <IconComponent className="text-surreal-accent-2" size={24} />
                        </motion.div>
                        <div>
                          <motion.span 
                            className="font-mono text-surreal-accent-4 text-xs tracking-wider block"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + 0.2 }}
                          >
                            {experience.date}
                          </motion.span>
                          <motion.h3 
                            className="font-cormorant text-2xl font-bold text-surreal-text mt-1 group-hover:text-surreal-accent-2 transition-colors"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + 0.3 }}
                          >
                            {experience.title}
                          </motion.h3>
                        </div>
                      </div>

                      <motion.p 
                        className="font-space-grotesk text-surreal-accent-1 text-lg mb-2"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.4 }}
                      >
                        {experience.subtitle}
                      </motion.p>
                      <motion.p 
                        className="text-surreal-text-secondary leading-relaxed"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                      >
                        {experience.description}
                      </motion.p>

                      <motion.div
                        className="mt-6 flex items-center space-x-2"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.6 }}
                      >
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              ['surreal-accent-1', 'surreal-accent-2', 'surreal-accent-3'][i]
                            }`}
                            animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                          />
                        ))}
                      </motion.div>
                    </motion.div>
                  </div>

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