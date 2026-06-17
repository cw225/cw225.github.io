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
    <section className="relative z-10 py-24 surreal-gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-surreal-accent-2 text-sm tracking-widest">// 精选梦境</span>
          <h2 className="font-cormorant text-4xl md:text-6xl font-bold mt-6">
            <span className="text-gradient-surreal">最新</span>{' '}
            <span className="text-surreal-text">作品</span>
          </h2>
          <p className="text-surreal-text-secondary mt-6 max-w-2xl mx-auto">
            探索我最近在梦境与现实之间创造的项目
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {featuredWorks.map((work, index) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="surreal-card overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={getImagePath(work.thumbnail)}
                    alt={work.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.7 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surreal-bg via-surreal-bg/20 to-transparent" />
                  <motion.div
                    className="absolute inset-0 border-2 border-transparent"
                    whileHover={{ 
                      borderColor: 'rgba(192, 132, 252, 0.5)',
                      boxShadow: '0 0 30px rgba(192, 132, 252, 0.3)'
                    }}
                  />
                  <div className="absolute top-4 right-4">
                    <span className="font-mono text-xs text-surreal-accent-4 tracking-wider bg-surreal-bg/80 px-3 py-1 rounded-full">
                      {work.year}
                    </span>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-surreal-accent-2/20 border border-surreal-accent-2/50 text-surreal-accent-2">
                      精选作品
                    </span>
                  </div>
                  <h3 className="font-cormorant text-2xl font-bold text-surreal-text mb-3 group-hover:text-surreal-accent-2 transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-surreal-text-secondary text-sm mb-6 line-clamp-2">
                    {work.description}
                  </p>
                  <motion.a
                    href={work.url}
                    className="inline-flex items-center text-surreal-accent-1 font-space-grotesk font-semibold group/link"
                    whileHover={{ x: 8 }}
                  >
                    <span className="text-surreal-accent-2">&gt;</span> 探索详情
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <ArrowRight className="ml-2" size={18} />
                    </motion.div>
                  </motion.a>
                </div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-surreal-accent-1/30 blur-xl"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-surreal-accent-2/30 blur-xl"
                  animate={{ scale: [1.5, 1, 1.5], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#portfolio"
            className="surreal-btn inline-flex items-center px-10 py-4 text-surreal-text font-space-grotesk text-lg font-semibold rounded-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            查看全部作品
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <ArrowRight className="ml-3" size={20} />
            </motion.div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}