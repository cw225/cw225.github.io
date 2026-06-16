import { motion } from 'framer-motion';
import { Instagram, CircleDot, Dribbble, Github, Mail } from 'lucide-react';
import socialData from '../../data/social.json';

const iconMap: Record<string, typeof Instagram> = {
  instagram: Instagram,
  behance: CircleDot,
  dribbble: Dribbble,
  github: Github,
};

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {socialData.map((social, index) => {
        const IconComponent = iconMap[social.icon] || Github;
        
        return (
          <motion.a
            key={social.name}
            href={social.url}
            className="group relative"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-14 h-14 flex items-center justify-center bg-cyber-card border border-cyber-cyan/30 group-hover:border-cyber-cyan group-hover:shadow-neon-cyan transition-all duration-300">
              <IconComponent className="text-cyber-cyan group-hover:text-cyber-pink transition-colors" size={24} />
            </div>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-cyber-text-secondary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {social.name}
            </span>
          </motion.a>
        );
      })}
      
      <motion.a
        href="mailto:hello@cyberlinda.dev"
        className="group relative"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: socialData.length * 0.1 }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="w-14 h-14 flex items-center justify-center bg-cyber-card border border-cyber-pink/30 group-hover:border-cyber-pink group-hover:shadow-neon-pink transition-all duration-300">
          <Mail className="text-cyber-pink group-hover:text-cyber-cyan transition-colors" size={24} />
        </div>
        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-cyber-text-secondary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Email
        </span>
      </motion.a>
    </div>
  );
}
