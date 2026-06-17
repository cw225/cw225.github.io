import { motion } from 'framer-motion';
import { Video, Music, ExternalLink, Play } from 'lucide-react';
import portfolioData from '../../data/portfolio.json';
import type { PortfolioItem } from '../../types';

const cardVariants = [
  { size: 'lg', rotate: -3, delay: 0.1 },
  { size: 'md', rotate: 2, delay: 0.2 },
  { size: 'md', rotate: -1.5, delay: 0.3 },
  { size: 'lg', rotate: 1.5, delay: 0.4 },
  { size: 'sm', rotate: -2.5, delay: 0.5 },
  { size: 'sm', rotate: 2, delay: 0.6 },
];

export default function WorkGrid() {
  const portfolios: PortfolioItem[] = portfolioData as PortfolioItem[];

  return (
    <section id="portfolio" className="relative z-10 py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 rounded-full bg-surreal-accent-2/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-surreal-accent-1/10 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1.3, 1, 1.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center space-x-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="w-3 h-3 rounded-full bg-surreal-accent-2"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-mono text-surreal-accent-2 text-sm tracking-widest">// 创作专辑</span>
            <motion.div
              className="w-3 h-3 rounded-full bg-surreal-accent-3"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </motion.div>
          <h2 className="font-cormorant text-4xl md:text-5xl font-bold mt-6">
            <span className="text-gradient-surreal">作品</span>{' '}
            <span className="text-surreal-text">展示</span>
          </h2>
          <motion.p
            className="text-surreal-text-secondary mt-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            我的创意内容，像音乐专辑一样呈现
          </motion.p>
        </motion.div>

        <div className="relative">
          <div className="absolute top-1/4 left-1/4 w-px h-48 bg-gradient-to-b from-transparent via-surreal-accent-2/30 to-transparent transform -rotate-12" />
          <div className="absolute bottom-1/3 right-1/4 w-px h-32 bg-gradient-to-b from-transparent via-surreal-accent-1/30 to-transparent transform rotate-6" />
          <div className="absolute top-1/2 left-1/2 w-20 h-px bg-gradient-to-r from-transparent via-surreal-accent-4/30 to-transparent" />

          <div className="grid grid-cols-12 gap-6">
            {portfolios.map((work, index) => {
              const variant = cardVariants[index];
              const isBilibili = work.platform === 'bilibili';
              const isDouyin = work.platform === 'douyin';
              const isVideo = work.type === 'video';
              
              let colSpan = 4;
              let rowSpan = 'auto';
              if (variant.size === 'lg') {
                colSpan = 5;
                rowSpan = 'row-span-2';
              } else if (variant.size === 'sm') {
                colSpan = 3;
              }

              return (
                <motion.a
                  key={work.title}
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative ${rowSpan}`}
                  style={{ gridColumn: `span ${colSpan}` }}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: variant.delay }}
                  animate={{ rotate: variant.rotate }}
                  whileHover={{ 
                    rotate: 0, 
                    scale: 1.05,
                    zIndex: 10
                  }}
                >
                  <motion.div
                    className={`relative overflow-hidden ${
                      isBilibili ? 'border-blue-500/40' : isDouyin ? 'border-red-500/40' : 'border-surreal-accent-2/40'
                    }`}
                    style={{
                      borderRadius: '12px',
                      borderWidth: '2px',
                      aspectRatio: variant.size === 'lg' ? '3/4' : '1/1'
                    }}
                    whileHover={{ 
                      boxShadow: isBilibili 
                        ? '0 0 40px rgba(59,130,246,0.4), 0 10px 40px rgba(0,0,0,0.3)' 
                        : isDouyin
                        ? '0 0 40px rgba(239,68,68,0.4), 0 10px 40px rgba(0,0,0,0.3)'
                        : '0 0 40px rgba(192, 132, 252, 0.4), 0 10px 40px rgba(0,0,0,0.3)'
                    }}
                  >
                    <motion.img
                      src={work.thumbnail}
                      alt={work.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-surreal-bg via-surreal-bg/30 to-transparent opacity-60" />
                    
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        className={`w-16 h-16 rounded-full flex items-center justify-center ${
                          isBilibili 
                            ? 'bg-blue-500/90' 
                            : isDouyin
                            ? 'bg-red-500/90'
                            : 'bg-surreal-accent-2/90'
                        }`}
                        whileHover={{ scale: 1.3 }}
                        transition={{ duration: 0.3 }}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{ boxShadow: isBilibili ? '0 0 30px rgba(59,130,246,0.8)' : isDouyin ? '0 0 30px rgba(239,68,68,0.8)' : '0 0 30px rgba(192, 132, 252, 0.8)' }}
                      >
                        {isVideo ? (
                          <Play className="text-white ml-1" size={28} fill="currentColor" />
                        ) : isBilibili ? (
                          <Video className="text-white" size={24} />
                        ) : (
                          <Music className="text-white" size={24} />
                        )}
                      </motion.div>
                    </motion.div>
                    
                    <div className="absolute top-3 right-3">
                      <motion.div
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          isBilibili 
                            ? 'bg-blue-500 text-white' 
                            : isDouyin
                            ? 'bg-red-500 text-white'
                            : 'bg-surreal-accent-2 text-white'
                        }`}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: variant.delay + 0.2 }}
                      >
                        {isBilibili ? 'B' : 'D'}
                      </motion.div>
                    </div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <motion.h3 
                        className="font-cormorant text-lg font-bold text-white drop-shadow-lg mb-1"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: variant.delay + 0.3 }}
                      >
                        {work.title}
                      </motion.h3>
                      <motion.p 
                        className="text-white/80 text-xs"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: variant.delay + 0.4 }}
                      >
                        {work.description}
                      </motion.p>
                    </div>

                    <motion.div
                      className="absolute top-3 left-3 w-2 h-2 rounded-full bg-white/60"
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    
                    {isVideo && (
                      <motion.div
                        className="absolute bottom-4 right-4 flex items-center space-x-1"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.8 }}
                        viewport={{ once: true }}
                        transition={{ delay: variant.delay + 0.5 }}
                      >
                        <div className={`w-1 h-1 rounded-full ${isBilibili ? 'bg-blue-400' : 'bg-red-400'}`} />
                        <div className={`w-1 h-1 rounded-full ${isBilibili ? 'bg-blue-400' : 'bg-red-400'}`} />
                        <div className={`w-1 h-1 rounded-full ${isBilibili ? 'bg-blue-400' : 'bg-red-400'}`} />
                      </motion.div>
                    )}
                  </motion.div>
                </motion.a>
              );
            })}
          </div>

          <motion.div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <div className="w-px h-8 bg-gradient-to-b from-surreal-accent-2 to-transparent" />
            <motion.div
              className="w-3 h-3 rounded-full bg-surreal-accent-2"
              animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="w-2 h-2 rounded-full bg-surreal-accent-1"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
            <motion.div
              className="w-2 h-2 rounded-full bg-surreal-accent-3"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            />
            <div className="w-px h-8 bg-gradient-to-t from-surreal-accent-2 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}