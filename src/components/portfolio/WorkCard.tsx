import { motion } from 'framer-motion';
import { ExternalLink, Video } from 'lucide-react';
import type { PortfolioItem } from '../../types';

interface WorkCardProps {
  work: PortfolioItem;
  index: number;
}

function getImagePath(path: string): string {
  if (path.startsWith('http')) return path;
  return __BASE_PATH__ + path.replace(/^\.\//, '');
}

export default function WorkCard({ work, index }: WorkCardProps) {
  const colors = ['surreal-accent-1', 'surreal-accent-2', 'surreal-accent-3', 'surreal-accent-4'];
  const colorClass = colors[index % colors.length];
  const hexColor = {
    'surreal-accent-1': '#ff6b9d',
    'surreal-accent-2': '#c084fc',
    'surreal-accent-3': '#22d3ee',
    'surreal-accent-4': '#facc15',
  }[colorClass];

  const isSocial = work.type === 'social';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="surreal-card overflow-hidden">
        <div className="relative aspect-square overflow-hidden">
          <motion.img
            src={getImagePath(work.thumbnail)}
            alt={work.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.7 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surreal-bg via-surreal-bg/20 to-transparent" />
          
          {isSocial && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-surreal-bg/60"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-20 h-20 rounded-full border-2 border-surreal-accent-4 flex items-center justify-center bg-surreal-accent-4/20">
                <Video className="text-surreal-accent-4" size={40} />
              </div>
            </motion.div>
          )}

          <motion.div
            className="absolute inset-0 border-2 border-transparent group-hover:border-surreal-accent-2/50 transition-colors"
            whileHover={{ boxShadow: `0 0 30px ${hexColor}40` }}
          />

          <div className="absolute top-4 left-4">
            <span className="font-mono text-xs text-surreal-accent-4 tracking-wider bg-surreal-bg/80 px-3 py-1 rounded-full">
              {work.year}
            </span>
          </div>

          <motion.div
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-surreal-bg/80 border border-surreal-accent-2/30"
            whileHover={{ scale: 1.3, rotate: 90 }}
            transition={{ duration: 0.3 }}
          >
            <ExternalLink className="text-surreal-accent-2" size={18} />
          </motion.div>

          <motion.div
            className={`absolute bottom-0 left-0 right-0 h-1 bg-surreal-accent-2/30`}
          >
            <motion.div
              className={`h-full bg-gradient-to-r from-surreal-accent-1 via-surreal-accent-2 to-surreal-accent-3`}
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
              style={{ boxShadow: '0 0 15px rgba(192, 132, 252, 0.5)' }}
            />
          </motion.div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              isSocial 
                ? 'bg-surreal-accent-4/20 border-surreal-accent-4/50 text-surreal-accent-4' 
                : 'bg-surreal-accent-2/20 border-surreal-accent-2/50 text-surreal-accent-2'
            }`}>
              {isSocial ? '社交平台' : '项目作品'}
            </span>
          </div>
          <h3 className="font-cormorant text-xl font-bold text-surreal-text mb-2 group-hover:text-surreal-accent-2 transition-colors">
            {work.title}
          </h3>
          <p className="text-surreal-text-secondary text-sm line-clamp-2">
            {work.description}
          </p>
        </div>

        <motion.div
          className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-surreal-accent-1/80 blur-md"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}