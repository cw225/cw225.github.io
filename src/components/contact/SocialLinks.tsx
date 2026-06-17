import { motion } from 'framer-motion';
import { Video, Music } from 'lucide-react';
import socialData from '../../data/social.json';

const iconMap: Record<string, typeof Video> = {
  video: Video,
  music: Music,
};

export default function SocialLinks() {
  return (
    <div className="flex items-center justify-center space-x-8">
      {socialData.map((social, index) => {
        const IconComponent = iconMap[social.icon] || Video;
        const isBilibili = social.name === 'B站';
        const isDouyin = social.name === '抖音';
        
        return (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.2 }}
            whileHover={{ scale: 1.15, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className={`w-16 h-16 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
                isBilibili 
                  ? 'bg-blue-600/10 border-blue-500/50' 
                  : isDouyin
                  ? 'bg-red-500/10 border-red-500/50'
                  : 'bg-surreal-bg-card border-surreal-accent-2/30'
              }`}
              whileHover={{ 
                boxShadow: isBilibili 
                  ? '0 0 30px rgba(59,130,246,0.6), 0 0 60px rgba(59,130,246,0.3)' 
                  : isDouyin
                  ? '0 0 30px rgba(239,68,68,0.6), 0 0 60px rgba(239,68,68,0.3)'
                  : '0 0 30px rgba(192, 132, 252, 0.6)'
              }}
            >
              <IconComponent className={`${
                isBilibili 
                  ? 'text-blue-400' 
                  : isDouyin
                  ? 'text-red-400'
                  : 'text-surreal-accent-2'
              } transition-colors`} size={28} />
            </motion.div>
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-space-grotesk text-sm text-surreal-text-secondary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {social.name}
            </span>
          </motion.a>
        );
      })}
    </div>
  );
}