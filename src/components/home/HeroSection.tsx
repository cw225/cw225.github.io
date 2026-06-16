import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import TypedText from './TypedText';
import personalData from '../../data/personal.json';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-purple/10 via-transparent to-cyber-cyan/10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center space-x-2 mb-6"
        >
          <motion.div
            animate={{ rotate: [0, 180, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="text-cyber-yellow" size={20} />
          </motion.div>
          <span className="font-mono text-sm text-cyber-text-secondary tracking-widest">
            正在建立连接...
          </span>
          <motion.div
            animate={{ rotate: [0, -180, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="text-cyber-yellow" size={20} />
          </motion.div>
        </motion.div>

        <motion.h1
          className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black mb-4 glitch-effect"
          data-text={personalData.name}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span className="text-cyber-pink text-shadow-neon-pink">{personalData.name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-8"
        >
          <h2 className="font-rajdhani text-2xl md:text-4xl font-bold text-cyber-yellow text-shadow-neon-yellow tracking-wider">
            {personalData.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-12"
        >
          <p className="font-mono text-lg md:text-xl text-cyber-text-secondary max-w-2xl mx-auto leading-relaxed">
            <TypedText text={personalData.bio} speed={80} className="text-cyber-text" />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <motion.a
            href="#portfolio"
            className="cyber-btn px-8 py-3 bg-cyber-pink/20 border border-cyber-pink text-cyber-pink font-rajdhani text-lg font-semibold hover:bg-cyber-pink hover:text-cyber-bg transition-all duration-300 border-glow-pink"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            查看作品
          </motion.a>
          <motion.a
            href="#contact"
            className="cyber-btn px-8 py-3 bg-transparent border border-cyber-cyan text-cyber-cyan font-rajdhani text-lg font-semibold hover:bg-cyber-cyan hover:text-cyber-bg transition-all duration-300 border-glow-cyan"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            联系合作
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            className="flex flex-col items-center text-cyber-text-secondary hover:text-cyber-cyan transition-colors"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="font-mono text-xs mb-2 tracking-widest">向下滚动</span>
            <ChevronDown size={28} />
          </motion.a>
        </motion.div>
      </motion.div>

      <div className="absolute top-1/4 left-10 w-px h-40 bg-gradient-to-b from-transparent via-cyber-cyan to-transparent opacity-50" />
      <div className="absolute top-1/3 right-10 w-px h-32 bg-gradient-to-b from-transparent via-cyber-pink to-transparent opacity-50" />
      <div className="absolute bottom-1/4 left-1/4 w-20 h-px bg-gradient-to-r from-transparent via-cyber-yellow to-transparent opacity-50" />
      <div className="absolute top-1/2 right-1/4 w-32 h-px bg-gradient-to-r from-transparent via-cyber-purple to-transparent opacity-50" />
    </section>
  );
}
