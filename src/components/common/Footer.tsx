import { motion } from 'framer-motion';
import { Github, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-surreal-bg-secondary border-t border-surreal-accent-2/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <motion.div
              className="w-8 h-8 rounded-full bg-gradient-to-br from-surreal-accent-1 to-surreal-accent-2 flex items-center justify-center"
              animate={{ rotate: [0, 180, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Sparkles className="text-white" size={14} />
            </motion.div>
            <span className="font-cormorant text-xl font-bold text-gradient-surreal">
              梦境之门
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-6"
          >
            <motion.a
              href="#"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-surreal-accent-2/20 border border-surreal-accent-2/30 text-surreal-accent-2 hover:bg-surreal-accent-2 hover:text-white transition-all"
              whileHover={{ scale: 1.2 }}
            >
              <Github size={20} />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2 text-surreal-text-secondary text-sm"
          >
            <span className="text-surreal-accent-4">*</span>
            <span>用</span>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="text-surreal-accent-1" size={14} />
            </motion.div>
            <span>和超现实魔法构建</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 pt-8 border-t border-surreal-accent-2/10"
        >
          <p className="font-mono text-xs text-surreal-text-secondary/60">
            2024 - 探索梦境与现实的边界
          </p>
        </motion.div>
      </div>
    </footer>
  );
}