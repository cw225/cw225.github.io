import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import portfolioData from '../../data/portfolio.json';

function getImagePath(path: string): string {
  if (path.startsWith('http')) return path;
  return __BASE_PATH__ + path.replace(/^\.\//, '');
}

export default function FeaturedWork() {
  const featuredWorks = portfolioData.slice(0, 2);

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
          <span className="font-mono text-cyber-cyan text-sm tracking-widest">// 精选作品</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-cyber-text mt-4">
            <span className="text-shadow-neon-cyan">最新</span>{' '}
            <span className="text-cyber-pink text-shadow-neon-pink">项目</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {featuredWorks.map((work, index) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="cyber-card p-1 overflow-hidden cyber-glow-hover">
                <div className="cyber-card-corner cyber-card-corner-tl" />
                <div className="cyber-card-corner cyber-card-corner-tr" />
                <div className="cyber-card-corner cyber-card-corner-bl" />
                <div className="cyber-card-corner cyber-card-corner-br" />
                <div className="cyber-scan-overlay" />
                <div className="relative aspect-[16/10] overflow-hidden cyber-card-inner">
                  <motion.img
                    src={getImagePath(work.thumbnail)}
                    alt={work.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 border border-cyber-cyan/30 group-hover:border-cyber-cyan group-hover:shadow-neon-cyan transition-all duration-300" />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-cyber-bg/80 border border-cyber-cyan/50">
                    <span className="font-mono text-xs text-cyber-cyan">0x{index.toString(16).toUpperCase()}</span>
                  </div>
                </div>
                <div className="p-6 cyber-card-inner">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-cyber-yellow text-xs tracking-wider">
                      [{work.year}]
                    </span>
                    <span className="px-3 py-1 bg-cyber-purple/20 border border-cyber-purple/50 text-cyber-purple text-xs font-semibold">
                      {work.type.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-orbitron text-xl font-bold text-cyber-text mb-2 group-hover:text-cyber-cyan transition-colors">
                    <span className="text-cyber-cyan text-shadow-neon-cyan">[</span>
                    {work.title}
                    <span className="text-cyber-cyan text-shadow-neon-cyan">]</span>
                  </h3>
                  <p className="text-cyber-text-secondary text-sm mb-4 line-clamp-2">
                    {work.description}
                  </p>
                  <motion.a
                    href={work.url}
                    className="inline-flex items-center text-cyber-cyan font-rajdhani font-semibold group/link"
                    whileHover={{ x: 5 }}
                  >
                    &gt; 查看详情
                    <ArrowRight className="ml-2 transition-transform group-hover/link:translate-x-1" size={18} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#portfolio"
            className="cyber-btn inline-flex items-center px-8 py-3 bg-transparent border border-cyber-pink text-cyber-pink font-rajdhani text-lg font-semibold hover:bg-cyber-pink hover:text-cyber-bg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            查看全部作品
            <ArrowRight className="ml-2" size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
