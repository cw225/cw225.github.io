import { motion } from 'framer-motion';
import portfolioData from '../../data/portfolio.json';
import WorkCard from './WorkCard';
import type { PortfolioItem } from '../../types';

export default function WorkGrid() {
  const portfolios: PortfolioItem[] = portfolioData as PortfolioItem[];
  
  return (
    <section id="portfolio" className="relative z-10 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyber-purple text-sm tracking-widest">// 作品</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-cyber-text mt-4">
            <span className="text-cyber-purple text-shadow-neon-purple">创意</span>{' '}
            <span className="text-cyber-cyan text-shadow-neon-cyan">作品</span>
          </h2>
          <p className="text-cyber-text-secondary mt-4 max-w-2xl mx-auto">
            数字艺术、品牌识别与实验性设计项目的集合
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolios.map((work, index) => (
            <WorkCard key={work.title} work={work} index={index} />
          ))}
        </div>

        {portfolioData.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto mb-6 border-2 border-dashed border-cyber-cyan/50 flex items-center justify-center">
              <span className="text-cyber-cyan text-4xl">?</span>
            </div>
            <h3 className="font-orbitron text-xl font-bold text-cyber-text mb-2">暂无项目</h3>
            <p className="text-cyber-text-secondary">正在从数字领域加载内容...</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
