import { motion } from 'framer-motion';
import { Github, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-cyber-bg-secondary border-t border-cyber-cyan/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-orbitron text-xl font-bold text-cyber-cyan text-shadow-neon-cyan">
              CYBER<span className="text-cyber-pink">PORTAL</span>
            </h3>
            <p className="text-cyber-text-secondary text-sm mt-2">
              2024 - 探索数字前沿
            </p>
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
              className="text-cyber-text-secondary hover:text-cyber-cyan transition-colors"
              whileHover={{ scale: 1.2 }}
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              href="#"
              className="text-cyber-text-secondary hover:text-cyber-pink transition-colors"
              whileHover={{ scale: 1.2 }}
            >
              <Twitter size={24} />
            </motion.a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-cyber-text-secondary text-sm"
          >
            <span className="text-cyber-green">//</span> 使用 React + 赛博朋克魔法构建
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
