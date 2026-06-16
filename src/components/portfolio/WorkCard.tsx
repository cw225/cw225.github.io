import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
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
  const colors = ['cyber-cyan', 'cyber-pink', 'cyber-purple', 'cyber-yellow'];
  const colorClass = colors[index % colors.length];
  const hexColor = {
    'cyber-cyan': '#00ffff',
    'cyber-pink': '#ff00ff',
    'cyber-purple': '#9d00ff',
    'cyber-yellow': '#ffff00',
  }[colorClass];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="cyber-card p-1 overflow-hidden cyber-glow-hover">
        <div className="cyber-card-corner cyber-card-corner-tl" />
        <div className="cyber-card-corner cyber-card-corner-tr" />
        <div className="cyber-card-corner cyber-card-corner-bl" />
        <div className="cyber-card-corner cyber-card-corner-br" />
        <div className="cyber-scan-overlay" />
        
        <div className="relative aspect-square overflow-hidden cyber-card-inner">
          <motion.img
            src={getImagePath(work.thumbnail)}
            alt={work.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-transparent opacity-70" />
          <motion.div
            className={`absolute inset-0 border border-${colorClass}/30`}
            whileHover={{ borderColor: hexColor, boxShadow: `0 0 25px ${hexColor}, 0 0 50px ${hexColor}` }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute top-2 left-2 px-2 py-1 bg-cyber-bg/90 border border-cyber-cyan/50">
            <span className="font-mono text-xs text-cyber-cyan">0x{String(index).padStart(2, '0')}</span>
          </div>
          <motion.div
            className={`absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-${colorClass}/20 border border-${colorClass}/50`}
            whileHover={{ scale: 1.3, rotate: 45 }}
            transition={{ duration: 0.3 }}
          >
            <ExternalLink className={`text-${colorClass}`} size={16} />
          </motion.div>
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-${colorClass}/50`}>
            <motion.div
              className={`h-full bg-${colorClass}`}
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
              style={{ boxShadow: `0 0 10px ${hexColor}` }}
            />
          </div>
        </div>
        
        <div className="p-6 cyber-card-inner">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-cyber-yellow text-xs tracking-wider">
              [{work.year}]
            </span>
            <span className={`px-3 py-1 bg-${colorClass}/20 border border-${colorClass}/50 text-${colorClass} text-xs font-semibold`}>
              {work.type.toUpperCase()}
            </span>
          </div>
          <h3 className={`font-orbitron text-lg font-bold text-cyber-text mb-2 group-hover:text-${colorClass} transition-colors`}>
            <span className={`text-${colorClass}`}>&lt;</span>
            {work.title}
            <span className={`text-${colorClass}`}>/&gt;</span>
          </h3>
          <p className="text-cyber-text-secondary text-sm line-clamp-2">
            {work.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
